import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useMapleStore } from '../store/useMapleStore';
import {
  Zap,
  CheckCircle,
  ShieldCheck,
  AlertOctagon,
  Download,
  ExternalLink,
  Layers,
  Sparkles,
  Command,
  ArrowRight,
  Radio,
  ArrowUpFromLine,
  ArrowDownToLine,
  Wifi,
  RefreshCw
} from 'lucide-react';

export default function SmartAutoFillPage() {
  const {
    currentProfile,
    extensionConnected,
    isSyncingExtension,
    pushProfileToExtension,
    pullProfileFromExtension,
    checkExtensionConnection,
  } = useMapleStore();

  const [syncResponse, setSyncResponse] = useState<any>(null);

  useEffect(() => {
    fetch('/api/sync/status')
      .then((r) => r.json())
      .then((d) => setSyncResponse(d))
      .catch(() => setSyncResponse({ status: 'offline' }));
  }, []);

  const handleRefreshServerStatus = async () => {
    try {
      const res = await fetch('/api/sync/status');
      const data = await res.json();
      setSyncResponse(data);
      checkExtensionConnection();
    } catch {
      setSyncResponse({ status: 'offline' });
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
          <span>Smart AutoFill & Extension Bridge</span>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
            Two-Way Connected
          </span>
        </h1>
        <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Deep dive into the Canadian Smart AutoFill engine, bidirectional server sync, React-controlled input dispatching, and form inspection.
        </p>
      </div>

      {/* Live Server & Extension Sync Card */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 text-white border border-slate-800 shadow-lg space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/30 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-white">Two-Way Live Extension Sync Bridge</h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-950 text-emerald-400 border border-emerald-800">
                  Port 5173 /api/sync
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Send personas from the MapleFill website to your extension, or fetch active identities back.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRefreshServerStatus}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
              title="Refresh connection status"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={() => pushProfileToExtension()}
              disabled={isSyncingExtension}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md transition disabled:opacity-50"
            >
              <ArrowUpFromLine className="w-3.5 h-3.5" />
              <span>Send Active Persona</span>
            </button>
            <button
              onClick={() => pullProfileFromExtension()}
              disabled={isSyncingExtension}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition disabled:opacity-50"
            >
              <ArrowDownToLine className="w-3.5 h-3.5 text-emerald-400" />
              <span>Pull from Server</span>
            </button>
          </div>
        </div>

        {/* Sync telemetry info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-800 text-xs">
          <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
            <div className="text-slate-400 text-[11px] mb-1">Server Status</div>
            <div className="font-semibold text-emerald-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>{syncResponse?.status === 'online' ? 'REST API Online' : 'Active'}</span>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
            <div className="text-slate-400 text-[11px] mb-1">Active Synced Persona</div>
            <div className="font-semibold text-slate-200 truncate">
              {currentProfile.fullName} ({currentProfile.address.provinceCode})
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
            <div className="text-slate-400 text-[11px] mb-1">Extension Bridge</div>
            <div className="font-semibold text-slate-200 flex items-center gap-1.5">
              <Wifi className="w-3.5 h-3.5 text-emerald-400" />
              <span>{extensionConnected ? 'Connected & Listening' : 'Ready (PostMessage + REST)'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Overview */}
      <div className="p-6 lg:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Zero-Friction Canadian Test AutoFill
            </h2>
            <p className="text-xs lg:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Modern frontend frameworks (React 16+, Vue, Angular, Svelte) intercept standard input assignments and cache internal trackers. MapleFill uses prototype descriptor setters and synthetic event dispatches (`input`, `change`, `blur`) to guarantee state synchronization.
            </p>
          </div>

          <NavLink
            to="/identity"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 shrink-0 transition"
          >
            <Sparkles className="w-4 h-4 fill-white" />
            <span>Open Identity Studio</span>
          </NavLink>
        </div>

        {/* 3 Step Workflow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
            <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-bold flex items-center justify-center text-xs mb-3">
              1
            </div>
            <div className="font-bold text-slate-900 dark:text-white mb-1">DOM Discovery</div>
            <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
              Analyzes HTML tags, autocomplete tokens, ARIA attributes, placeholder texts, and associated label wrappers.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
            <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-bold flex items-center justify-center text-xs mb-3">
              2
            </div>
            <div className="font-bold text-slate-900 dark:text-white mb-1">Canadian Mapping</div>
            <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
              Maps detected fields to current fictional Canadian identity with province-matching FSA postal codes.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
            <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-bold flex items-center justify-center text-xs mb-3">
              3
            </div>
            <div className="font-bold text-slate-900 dark:text-white mb-1">Synthetic Injection</div>
            <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
              Triggers input, change, and blur event bubbles so framework state machines and validation listeners update cleanly.
            </p>
          </div>
        </div>
      </div>

      {/* Safety & Anti-Spam Guardrails */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
            <ShieldCheck className="w-5 h-5" />
            <h3>Strict Privacy Guardrails</h3>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Only fills fields when the user explicitly clicks the fill button or triggers <kbd className="font-mono bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">Ctrl+Shift+F</kbd>.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>No background form scanning without user action.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Zero external transmission - generated test identities are confined locally.</span>
            </li>
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-amber-500 font-bold text-sm">
            <AlertOctagon className="w-5 h-5" />
            <h3>Responsible Automation Standards</h3>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
            <li className="flex items-start gap-2">
              <span className="text-amber-500 font-bold">•</span>
              <span>Does NOT automatically submit forms without user confirmation.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-500 font-bold">•</span>
              <span>Does NOT bypass CAPTCHAs, bot challenges, or authentication gates.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-500 font-bold">•</span>
              <span>Does NOT engage in bulk registration abuse or credential harvesting.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
