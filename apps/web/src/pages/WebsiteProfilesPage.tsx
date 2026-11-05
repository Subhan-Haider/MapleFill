import React, { useState } from 'react';
import { useMapleStore } from '../store/useMapleStore';
import { WebsiteProfile, CanadianProvinceCode } from '@maplefill/shared';
import { PROVINCE_CODES, PROVINCES_AND_TERRITORIES } from '@maplefill/canadian-data';
import {
  Globe,
  Plus,
  Trash2,
  Check,
  Sparkles,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

export default function WebsiteProfilesPage() {
  const { websiteProfiles, addWebsiteProfile, deleteWebsiteProfile, addToast } = useMapleStore();

  const [isAdding, setIsAdding] = useState(false);
  const [domain, setDomain] = useState('');
  const [profileName, setProfileName] = useState('');
  const [provinceCode, setProvinceCode] = useState<CanadianProvinceCode>('ON');

  const handleAddProfile = () => {
    if (!domain.trim() || !profileName.trim()) return;
    const cleanDomain = domain.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
    const newProfile: WebsiteProfile = {
      id: 'wp_' + Date.now().toString(36),
      domain: cleanDomain,
      profileName: profileName.trim(),
      provinceCode,
      customFieldValues: {},
      lastUsed: Date.now(),
      createdAt: Date.now(),
    };
    addWebsiteProfile(newProfile);
    setIsAdding(false);
    setDomain('');
    setProfileName('');
    addToast({
      type: 'success',
      title: 'Website Profile Bound',
      description: `Mapped "${cleanDomain}" to ${profileName}.`,
    });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <span>Website-Specific Profiles</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400 border border-blue-300 dark:border-blue-800">
              Domain Mapping
            </span>
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Assign persistent Canadian test profiles to specific target staging, testing, or development domains.
          </p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 transition"
        >
          <Plus className="w-4 h-4" />
          <span>{isAdding ? 'Close Drawer' : 'Add Domain Profile'}</span>
        </button>
      </div>

      {/* Add Drawer */}
      {isAdding && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-500/50 shadow-md space-y-4 animate-scale-in">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">
            Link Domain to Custom Canadian Profile
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Domain / Hostname
              </label>
              <input
                type="text"
                placeholder="e.g. checkout.staging.internal"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Profile Name
              </label>
              <input
                type="text"
                placeholder="e.g. Ontario Corporate Buyer"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Assigned Canadian Province
              </label>
              <select
                value={provinceCode}
                onChange={(e) => setProvinceCode(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {PROVINCE_CODES.map((c) => (
                  <option key={c} value={c}>
                    {c} — {PROVINCES_AND_TERRITORIES[c].name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={handleAddProfile}
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition"
            >
              Save Website Profile
            </button>
          </div>
        </div>
      )}

      {/* Profiles List */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="font-bold text-base text-slate-900 dark:text-white">
          Configured Websites ({websiteProfiles.length})
        </h3>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {websiteProfiles.map((wp) => (
            <div key={wp.id} className="py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                    {wp.domain}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {wp.profileName} • Region:{' '}
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      {wp.provinceCode}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => deleteWebsiteProfile(wp.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  title="Remove mapping"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

