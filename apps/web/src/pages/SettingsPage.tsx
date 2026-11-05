import React, { useState } from 'react';
import { useMapleStore } from '../store/useMapleStore';
import { PROVINCE_CODES, PROVINCES_AND_TERRITORIES } from '@maplefill/canadian-data';
import { CanadianProvinceCode } from '@maplefill/shared';
import {
  Settings,
  Save,
  RotateCcw,
  Sun,
  Moon,
  Keyboard,
  ShieldCheck,
  Check
} from 'lucide-react';

export default function SettingsPage() {
  const { settings, updateSettings, addToast } = useMapleStore();
  const [localSettings, setLocalSettings] = useState(settings);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateSettings(localSettings);
    setSaved(true);
    addToast({
      type: 'success',
      title: 'Preferences Saved',
      description: 'Your local generator settings have been updated.',
    });
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    updateSettings({
      theme: 'light',
      defaultProvince: 'all',
      defaultProfileCount: 10,
      defaultExportFormat: 'json',
      clipboardHistoryEnabled: true,
      autoCopyOnGenerate: false,
      safeTestSinEnabled: true,
      enableKeyboardShortcuts: true,
      anonymizeInPrivacyMode: true,
    });
    setLocalSettings(settings);
    addToast({
      type: 'info',
      title: 'Settings Reset',
      description: 'Restored default MapleFill parameters.',
    });
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <span>Settings & Preferences</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
              Local Storage
            </span>
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Customize default Canadian generation defaults, keyboard shortcuts, export formats, and privacy settings.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 transition"
          >
            {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            <span>{saved ? 'Saved!' : 'Save Settings'}</span>
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {/* Appearance & Theme */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Theme & Display</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">Color Theme</label>
              <select
                value={localSettings.theme}
                onChange={(e) => setLocalSettings({ ...localSettings, theme: e.target.value as any })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="light">Light Theme (Default)</option>
                <option value="dark">Dark Theme</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">Default Export Format</label>
              <select
                value={localSettings.defaultExportFormat}
                onChange={(e) => setLocalSettings({ ...localSettings, defaultExportFormat: e.target.value as any })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="json">JSON (Pretty-printed)</option>
                <option value="csv">CSV (Comma-separated)</option>
                <option value="sql">SQL (Insert Statements)</option>
                <option value="tsv">TSV (Tab-separated)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Canadian Geographic Defaults */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Canadian Localization Defaults</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">Default Province / Territory</label>
              <select
                value={localSettings.defaultProvince}
                onChange={(e) => setLocalSettings({ ...localSettings, defaultProvince: e.target.value as any })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="all">Any Canadian Province (Random)</option>
                {PROVINCE_CODES.map((c) => (
                  <option key={c} value={c}>
                    {c} — {PROVINCES_AND_TERRITORIES[c].name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">Default Profile Count</label>
              <input
                type="number"
                min="1"
                max="1000"
                value={localSettings.defaultProfileCount}
                onChange={(e) => setLocalSettings({ ...localSettings, defaultProfileCount: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Toggles & Privacy */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 text-xs">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Automation & Privacy Controls</h3>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 cursor-pointer">
              <div>
                <div className="font-semibold text-slate-800 dark:text-slate-200">Clipboard History</div>
                <div className="text-[11px] text-slate-500">Locally save recently generated test data for quick re-use.</div>
              </div>
              <input
                type="checkbox"
                checked={localSettings.clipboardHistoryEnabled}
                onChange={(e) => setLocalSettings({ ...localSettings, clipboardHistoryEnabled: e.target.checked })}
                className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 cursor-pointer">
              <div>
                <div className="font-semibold text-slate-800 dark:text-slate-200">Safe Test Social Insurance Number (SIN)</div>
                <div className="text-[11px] text-slate-500">Include safe 046-XXX test SIN numbers for Canadian financial forms.</div>
              </div>
              <input
                type="checkbox"
                checked={localSettings.safeTestSinEnabled}
                onChange={(e) => setLocalSettings({ ...localSettings, safeTestSinEnabled: e.target.checked })}
                className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 cursor-pointer">
              <div>
                <div className="font-semibold text-slate-800 dark:text-slate-200">Browser Extension Keyboard Shortcuts</div>
                <div className="text-[11px] text-slate-500">Enable <kbd className="font-mono bg-slate-200 dark:bg-slate-700 px-1 py-0.5 rounded">Ctrl+Shift+F</kbd> for instant page autofill.</div>
              </div>
              <input
                type="checkbox"
                checked={localSettings.enableKeyboardShortcuts}
                onChange={(e) => setLocalSettings({ ...localSettings, enableKeyboardShortcuts: e.target.checked })}
                className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

