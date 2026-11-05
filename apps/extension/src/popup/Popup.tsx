import React, { useState, useEffect } from 'react';
import { generateCanadianIdentity } from '@maplefill/generator';
import { PROVINCE_CODES, PROVINCES_AND_TERRITORIES } from '@maplefill/canadian-data';
import { CanadianIdentity, CanadianProvinceCode, FormInspectionReport } from '@maplefill/shared';
import { FillResult } from '@maplefill/form-filling';
import {
  Sparkles,
  Zap,
  RefreshCw,
  Copy,
  Check,
  ShieldCheck,
  Scan,
  Trash2,
  ExternalLink,
  ArrowDownToLine,
  ArrowUpFromLine,
  Wifi,
  WifiOff,
  Radio
} from 'lucide-react';

const SYNC_SERVER_URL = 'http://localhost:5173/api/sync';

export default function Popup() {
  const [selectedProvince, setSelectedProvince] = useState<CanadianProvinceCode | 'all'>('all');
  const [profile, setProfile] = useState<CanadianIdentity | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [fillStatus, setFillStatus] = useState<string | null>(null);
  const [scanReport, setScanReport] = useState<FormInspectionReport | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [isFilling, setIsFilling] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isWebConnected, setIsWebConnected] = useState<boolean>(false);
  const [syncFeedback, setSyncFeedback] = useState<string | null>(null);

  // Check Web App connection & initial profile
  useEffect(() => {
    // 1. Check if chrome.storage already has a synced profile
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.local.get(['syncedProfile', 'currentProfile'], (res) => {
        if (res.syncedProfile) {
          setProfile(res.syncedProfile);
        } else if (res.currentProfile) {
          setProfile(res.currentProfile);
        } else {
          setProfile(generateCanadianIdentity({ province: selectedProvince }));
        }
      });
    } else {
      setProfile(generateCanadianIdentity({ province: selectedProvince }));
    }

    // 2. Ping web server for connection
    checkWebConnection();
  }, [selectedProvince]);

  const checkWebConnection = async () => {
    try {
      const res = await fetch(`${SYNC_SERVER_URL}/status`, { signal: AbortSignal.timeout(1200) });
      if (res.ok) {
        const data = await res.json();
        setIsWebConnected(true);
        if (data.hasProfile && data.activeProfileName) {
          setSyncFeedback(`Web app ready: ${data.activeProfileName}`);
        }
      } else {
        setIsWebConnected(false);
      }
    } catch {
      setIsWebConnected(false);
    }
  };

  const handleRegenerate = () => {
    const newProfile = generateCanadianIdentity({ province: selectedProvince });
    setProfile(newProfile);
    setFillStatus(null);
    setSyncFeedback(null);
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.local.set({ currentProfile: newProfile });
    }
  };

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  // Sync from Web App: Fetch active persona from server or open web app
  const handleSyncFromWeb = async () => {
    setIsSyncing(true);
    setSyncFeedback('Checking server for active profile...');
    try {
      const res = await fetch(`${SYNC_SERVER_URL}/profile`, { signal: AbortSignal.timeout(2000) });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.profile) {
          setProfile(data.profile);
          setIsWebConnected(true);
          setSyncFeedback(`Synced "${data.profile.fullName}" from Web!`);
          if (typeof chrome !== 'undefined' && chrome.storage) {
            chrome.storage.local.set({
              currentProfile: data.profile,
              syncedProfile: data.profile,
              lastSyncedAt: Date.now(),
            });
          }
        } else {
          setSyncFeedback('Connected to Web App, but no active profile found on server yet.');
        }
      } else {
        setIsWebConnected(false);
        setSyncFeedback('Web server not running on localhost:5173.');
      }
    } catch {
      setIsWebConnected(false);
      setSyncFeedback('Could not connect to MapleFill web server.');
    } finally {
      setIsSyncing(false);
      setTimeout(() => setSyncFeedback(null), 4000);
    }
  };

  // Push to Web App: Send current extension persona to server
  const handlePushToWeb = async () => {
    if (!profile) return;
    setIsSyncing(true);
    setSyncFeedback('Pushing profile to Web App...');
    try {
      const res = await fetch(`${SYNC_SERVER_URL}/profile`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile, source: 'extension' }),
        signal: AbortSignal.timeout(2000),
      });
      if (res.ok) {
        setIsWebConnected(true);
        setSyncFeedback(`Pushed "${profile.fullName}" to Web App!`);
      } else {
        setSyncFeedback('Server returned error while saving.');
      }
    } catch {
      setIsWebConnected(false);
      setSyncFeedback('Web server offline. Open http://localhost:5173');
    } finally {
      setIsSyncing(false);
      setTimeout(() => setSyncFeedback(null), 4000);
    }
  };

  const handleFillPage = async () => {
    if (!profile) return;
    setIsFilling(true);
    setFillStatus(null);

    try {
      if (typeof chrome !== 'undefined' && chrome.tabs) {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (tab?.id) {
          chrome.tabs.sendMessage(
            tab.id,
            { type: 'FILL_PAGE', identity: profile },
            (response) => {
              setIsFilling(false);
              if (response?.success) {
                const res = response.result as FillResult;
                setFillStatus(`Successfully filled ${res.totalFilled} field${res.totalFilled === 1 ? '' : 's'}!`);
              } else {
                setFillStatus(response?.error || 'No compatible form inputs found on this page.');
              }
            }
          );
          return;
        }
      }
      setTimeout(() => {
        setIsFilling(false);
        setFillStatus('Active tab simulated: 5 fields filled.');
      }, 400);
    } catch {
      setIsFilling(false);
      setFillStatus('Unable to access current tab.');
    }
  };

  const handleScanPage = async () => {
    setIsScanning(true);
    try {
      if (typeof chrome !== 'undefined' && chrome.tabs) {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (tab?.id) {
          chrome.tabs.sendMessage(tab.id, { type: 'SCAN_PAGE' }, (response) => {
            setIsScanning(false);
            if (response?.success) {
              setScanReport(response.report);
            }
          });
          return;
        }
      }
      setIsScanning(false);
    } catch {
      setIsScanning(false);
    }
  };

  const handleClearPage = async () => {
    if (typeof chrome !== 'undefined' && chrome.tabs) {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tab?.id) {
        chrome.tabs.sendMessage(tab.id, { type: 'CLEAR_FIELDS' }, (res) => {
          if (res?.success) {
            setFillStatus(`Cleared ${res.cleared} input fields.`);
          }
        });
      }
    }
  };

  const openWebApp = () => {
    if (typeof chrome !== 'undefined' && chrome.tabs) {
      chrome.tabs.create({ url: 'http://localhost:5173/' });
    } else {
      window.open('http://localhost:5173/', '_blank');
    }
  };

  return (
    <div className="flex flex-col min-h-[500px] w-[370px] p-4 bg-slate-900 text-slate-100 select-none">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-950 font-bold text-white text-base">
            🍁
          </div>
          <div>
            <h1 className="font-bold text-base tracking-tight leading-none text-white">MapleFill</h1>
            <span className="text-[10px] text-emerald-400 font-medium tracking-wide uppercase">Canadian Smart AutoFill</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={checkWebConnection}
            title={isWebConnected ? 'Connected to Web Server (Port 5173)' : 'Web Server Offline'}
            className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition ${
              isWebConnected ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/80' : 'bg-slate-800 text-slate-400'
            }`}
          >
            {isWebConnected ? <Wifi className="w-3.5 h-3.5 text-emerald-400 animate-pulse" /> : <WifiOff className="w-3.5 h-3.5 text-slate-500" />}
            <span className="text-[10px] hidden sm:inline">{isWebConnected ? 'Live' : 'Offline'}</span>
          </button>
          <button
            onClick={handleRegenerate}
            title="Generate New Profile"
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition flex items-center"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Two-Way Server Sync Banner */}
      <div className="mt-2.5 mb-1 px-2.5 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700/80 flex items-center justify-between text-[11px]">
        <div className="flex items-center gap-1.5 text-slate-300">
          <Radio className={`w-3.5 h-3.5 ${isWebConnected ? 'text-emerald-400' : 'text-slate-500'}`} />
          <span className="font-medium text-slate-200">
            {isWebConnected ? 'Server Bridge Active' : 'Standalone Mode'}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleSyncFromWeb}
            disabled={isSyncing}
            title="Pull active profile from MapleFill Website"
            className="px-2 py-0.5 rounded bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-600/40 font-medium flex items-center gap-1 text-[10px] transition disabled:opacity-50"
          >
            <ArrowDownToLine className="w-3 h-3" />
            Pull Web
          </button>
          <button
            onClick={handlePushToWeb}
            disabled={isSyncing || !profile}
            title="Push current extension profile to MapleFill Website"
            className="px-2 py-0.5 rounded bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-600/40 font-medium flex items-center gap-1 text-[10px] transition disabled:opacity-50"
          >
            <ArrowUpFromLine className="w-3 h-3" />
            Push Web
          </button>
        </div>
      </div>

      {/* Sync Status Banner */}
      {syncFeedback && (
        <div className="mb-2 p-2 rounded-lg bg-slate-800 border border-emerald-500/30 text-emerald-300 text-[11px] flex items-center gap-1.5 animate-fadeIn">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="truncate">{syncFeedback}</span>
        </div>
      )}

      {/* Province Filter */}
      <div className="my-2 flex items-center justify-between text-xs">
        <span className="text-slate-400 font-medium">Target Province:</span>
        <select
          value={selectedProvince}
          onChange={(e) => setSelectedProvince(e.target.value as any)}
          className="bg-slate-800 border border-slate-700 text-slate-200 rounded px-2 py-1 text-xs outline-none focus:border-emerald-500"
        >
          <option value="all">Any Province (Random)</option>
          {PROVINCE_CODES.map((code) => (
            <option key={code} value={code}>
              {code} - {PROVINCES_AND_TERRITORIES[code].name}
            </option>
          ))}
        </select>
      </div>

      {/* Active Profile Card */}
      {profile && (
        <div className="bg-slate-800/80 rounded-xl p-3 border border-slate-700/80 shadow-md space-y-2 mb-3">
          <div className="flex items-start justify-between">
            <div>
              <div className="font-semibold text-sm text-slate-100 flex items-center gap-1.5">
                {profile.fullName}
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 font-mono">
                  {profile.address.provinceCode}
                </span>
              </div>
              <div className="text-xs text-slate-400">{profile.jobTitle} • {profile.company}</div>
            </div>
            <button
              onClick={() => copyToClipboard(profile.fullName, 'fullName')}
              className="p-1 rounded text-slate-400 hover:text-slate-200"
            >
              {copiedField === 'fullName' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] pt-1 border-t border-slate-700/60">
            <div className="flex flex-col">
              <span className="text-slate-400">Email:</span>
              <span className="font-mono text-slate-300 truncate" title={profile.email}>{profile.email}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-slate-400">Phone:</span>
              <span className="font-mono text-slate-300">{profile.phoneFormatted}</span>
            </div>
          </div>

          <div className="text-[11px] pt-1 border-t border-slate-700/60 flex items-center justify-between">
            <span className="text-slate-400 truncate">
              {profile.address.addressLine1}, {profile.address.city} {profile.address.postalCode}
            </span>
            <button
              onClick={() => copyToClipboard(profile.address.formattedAddress, 'address')}
              className="p-1 text-slate-400 hover:text-slate-200 ml-1"
            >
              {copiedField === 'address' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            </button>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="space-y-2 mb-3">
        <button
          onClick={handleFillPage}
          disabled={isFilling}
          className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 transition duration-150 disabled:opacity-50"
        >
          <Zap className="w-4 h-4 fill-white" />
          {isFilling ? 'Filling Form...' : 'Fill Current Page (Ctrl+Shift+F)'}
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={handleScanPage}
            disabled={isScanning}
            className="py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-medium text-xs flex items-center justify-center gap-1.5 transition"
          >
            <Scan className="w-3.5 h-3.5 text-emerald-400" />
            {isScanning ? 'Scanning...' : 'Inspect Form'}
          </button>
          <button
            onClick={handleClearPage}
            className="py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-medium text-xs flex items-center justify-center gap-1.5 transition"
          >
            <Trash2 className="w-3.5 h-3.5 text-rose-400" />
            Clear Fields
          </button>
        </div>
      </div>

      {/* Status or Scan Summary */}
      {fillStatus && (
        <div className="mb-3 p-2.5 rounded-lg bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{fillStatus}</span>
        </div>
      )}

      {scanReport && (
        <div className="mb-3 p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-xs space-y-1.5">
          <div className="flex justify-between font-semibold text-slate-200">
            <span>Detected Fields: {scanReport.totalFields}</span>
            <span className="text-emerald-400">{scanReport.requiredFields} Required</span>
          </div>
          <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto">
            {scanReport.fields.map((f) => (
              <span key={f.id} className="px-1.5 py-0.5 rounded bg-slate-700 text-[10px] text-slate-300">
                {f.detectedType} ({f.confidence}%)
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Footer Info */}
      <div className="mt-auto pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
        <div className="flex items-center gap-1 text-emerald-400">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>100% Offline & Fictional</span>
        </div>
        <button
          onClick={openWebApp}
          className="hover:text-emerald-300 flex items-center gap-1 font-medium transition"
        >
          Open App <ExternalLink className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
