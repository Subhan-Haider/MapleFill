import React, { useState, useEffect } from 'react';
import { PROVINCE_CODES, PROVINCES_AND_TERRITORIES } from '@maplefill/canadian-data';
import { CanadianProvinceCode } from '@maplefill/shared';
import { Save, Shield, Keyboard, Sliders, Check } from 'lucide-react';

export default function Options() {
  const [defaultProvince, setDefaultProvince] = useState<CanadianProvinceCode | 'all'>('all');
  const [phoneFormat, setPhoneFormat] = useState('national');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.sync.get(['defaultProvince', 'phoneFormat'], (res) => {
        if (res.defaultProvince) setDefaultProvince(res.defaultProvince);
        if (res.phoneFormat) setPhoneFormat(res.phoneFormat);
      });
    }
  }, []);

  const handleSave = () => {
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.sync.set({ defaultProvince, phoneFormat }, () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      });
    } else {
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-8 text-slate-100">
      <div className="flex items-center gap-3 pb-6 border-b border-slate-800">
        <span className="text-3xl">🍁</span>
        <div>
          <h1 className="text-xl font-bold">MapleFill Extension Preferences</h1>
          <p className="text-xs text-slate-400">Configure default Canadian generation rules and shortcuts</p>
        </div>
      </div>

      <div className="space-y-6 mt-6">
        {/* Province Setting */}
        <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/80 space-y-2">
          <label className="text-sm font-semibold flex items-center gap-2">
            <Sliders className="w-4 h-4 text-emerald-400" />
            Default Canadian Province
          </label>
          <p className="text-xs text-slate-400">Preferred region for address and area-code generation</p>
          <select
            value={defaultProvince}
            onChange={(e) => setDefaultProvince(e.target.value as any)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-xs text-slate-200 outline-none focus:border-emerald-500"
          >
            <option value="all">Any Province (Random Canadian selection)</option>
            {PROVINCE_CODES.map((c) => (
              <option key={c} value={c}>
                {c} - {PROVINCES_AND_TERRITORIES[c].name}
              </option>
            ))}
          </select>
        </div>

        {/* Keyboard Shortcuts */}
        <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/80 space-y-3">
          <label className="text-sm font-semibold flex items-center gap-2">
            <Keyboard className="w-4 h-4 text-emerald-400" />
            Keyboard Shortcuts
          </label>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between items-center py-1 border-b border-slate-700/50">
              <span className="text-slate-300">AutoFill Current Page</span>
              <kbd className="px-2 py-1 bg-slate-900 border border-slate-700 rounded font-mono text-emerald-400">
                Ctrl + Shift + F
              </kbd>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-slate-300">Generate New Profile</span>
              <kbd className="px-2 py-1 bg-slate-900 border border-slate-700 rounded font-mono text-emerald-400">
                Ctrl + Shift + G
              </kbd>
            </div>
          </div>
        </div>

        {/* Privacy badge */}
        <div className="bg-emerald-950/40 p-4 rounded-xl border border-emerald-800/60 flex items-start gap-3">
          <Shield className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="text-xs text-emerald-200/90 leading-relaxed">
            <span className="font-semibold text-emerald-300">Privacy Guarantee:</span> MapleFill operates strictly client-side. No user data, web form entries, or browsing histories are ever stored externally or transmitted over the network.
          </div>
        </div>

        {/* Save button */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-semibold text-xs text-white shadow-lg shadow-emerald-950/60 transition"
          >
            {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            {saved ? 'Saved!' : 'Save Preferences'}
          </button>
        </div>
      </div>
    </div>
  );
}

