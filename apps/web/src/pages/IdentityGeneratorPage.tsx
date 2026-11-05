import React, { useState } from 'react';
import {
  generateCanadianIdentity,
  generateBulkIdentities,
  identitiesToCSV,
  identitiesToJSON,
  identitiesToSQL,
  generateCanadianAddress,
  generateCanadianPhone,
  generateFictionalEmail,
} from '@maplefill/generator';
import { PROVINCE_CODES, PROVINCES_AND_TERRITORIES } from '@maplefill/canadian-data';
import { CanadianIdentity, CanadianProvinceCode, GenderOption } from '@maplefill/shared';
import { useMapleStore } from '../store/useMapleStore';
import {
  Sparkles,
  Copy,
  Check,
  Lock,
  Unlock,
  RefreshCw,
  Download,
  Filter,
  Users,
  ShieldAlert,
  Sliders,
  FileSpreadsheet,
  FileCode,
  FileText,
  ArrowUpFromLine
} from 'lucide-react';

export default function IdentityGeneratorPage() {
  const { currentProfile, setCurrentProfile, addClipboardItem, addToast, pushProfileToExtension, isSyncingExtension } = useMapleStore();

  const [gender, setGender] = useState<GenderOption>('all');
  const [province, setProvince] = useState<CanadianProvinceCode | 'all'>('all');
  const [minAge, setMinAge] = useState(21);
  const [maxAge, setMaxAge] = useState(65);
  const [lockedFields, setLockedFields] = useState<Record<string, boolean>>({});

  // Bulk Generation State
  const [bulkCount, setBulkCount] = useState(10);
  const [isGeneratingBulk, setIsGeneratingBulk] = useState(false);
  const [bulkProgress, setBulkProgress] = useState(0);
  const [bulkIdentities, setBulkIdentities] = useState<CanadianIdentity[]>([]);
  const [isCancelled, setIsCancelled] = useState(false);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const toggleLock = (fieldKey: string) => {
    setLockedFields((prev) => ({
      ...prev,
      [fieldKey]: !prev[fieldKey],
    }));
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(label);
    addClipboardItem({
      type: 'field',
      label,
      value: text,
      isPinned: false,
    });
    addToast({
      type: 'success',
      title: 'Copied to Clipboard',
      description: text,
    });
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleRegenerateSingle = (field: 'name' | 'address' | 'phone' | 'email') => {
    if (lockedFields[field]) {
      addToast({ type: 'info', title: 'Field Locked', description: `Unlock ${field} to regenerate it.` });
      return;
    }

    if (field === 'name') {
      const fresh = generateCanadianIdentity({ gender, province });
      setCurrentProfile({
        ...currentProfile,
        firstName: fresh.firstName,
        lastName: fresh.lastName,
        fullName: fresh.fullName,
        username: fresh.username,
        displayName: fresh.displayName,
      });
    } else if (field === 'address') {
      const freshAddr = generateCanadianAddress({ province });
      setCurrentProfile({
        ...currentProfile,
        address: freshAddr,
      });
    } else if (field === 'phone') {
      const freshPhone = generateCanadianPhone({ province: currentProfile.address.provinceCode });
      setCurrentProfile({
        ...currentProfile,
        phone: freshPhone.raw,
        phoneFormatted: freshPhone.formatted,
      });
    } else if (field === 'email') {
      const freshEmail = generateFictionalEmail({
        firstName: currentProfile.firstName,
        lastName: currentProfile.lastName,
      });
      setCurrentProfile({
        ...currentProfile,
        email: freshEmail,
      });
    }
  };

  const handleRegenerateAll = () => {
    const lockedSubset: Partial<CanadianIdentity> = {};
    if (lockedFields['name']) {
      lockedSubset.firstName = currentProfile.firstName;
      lockedSubset.lastName = currentProfile.lastName;
      lockedSubset.fullName = currentProfile.fullName;
      lockedSubset.username = currentProfile.username;
    }
    if (lockedFields['address']) lockedSubset.address = currentProfile.address;
    if (lockedFields['phone']) {
      lockedSubset.phone = currentProfile.phone;
      lockedSubset.phoneFormatted = currentProfile.phoneFormatted;
    }
    if (lockedFields['email']) lockedSubset.email = currentProfile.email;

    const fresh = generateCanadianIdentity({
      gender,
      province,
      minAge,
      maxAge,
      lockedFields: lockedSubset,
    });
    setCurrentProfile(fresh);
  };

  // Bulk generator handler
  const handleStartBulk = async () => {
    setIsGeneratingBulk(true);
    setBulkProgress(0);
    setIsCancelled(false);

    let cancelled = false;

    const results = await generateBulkIdentities({
      total: bulkCount,
      gender,
      province,
      minAge,
      maxAge,
      chunkSize: 100,
      onProgress: (p) => setBulkProgress(p),
      shouldCancel: () => cancelled,
    });

    setBulkIdentities(results);
    setIsGeneratingBulk(false);
    addToast({
      type: 'success',
      title: 'Bulk Generation Complete',
      description: `Generated ${results.length} fictional Canadian identities.`,
    });
  };

  const downloadFile = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <span>Identity Profile Studio</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
              100% Fictional
            </span>
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Generate customized Canadian test personas with province-matching addresses, reserved emails, and safe test numbers.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => pushProfileToExtension()}
            disabled={isSyncingExtension}
            title="Send this Canadian persona to Chrome Extension"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs border border-slate-200 dark:border-slate-700 shadow-xs transition disabled:opacity-50"
          >
            <ArrowUpFromLine className="w-4 h-4 text-emerald-500" />
            <span>Send to Extension</span>
          </button>
          <button
            onClick={handleRegenerateAll}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 transition"
          >
            <Sparkles className="w-4 h-4" />
            <span>Regenerate Profile</span>
          </button>
        </div>
      </div>

      {/* Generator Configuration Bar */}
      <div className="p-4 lg:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Province Filter */}
        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
            Target Province / Territory
          </label>
          <select
            value={province}
            onChange={(e) => setProvince(e.target.value as any)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">All Provinces (Random Canadian)</option>
            {PROVINCE_CODES.map((code) => (
              <option key={code} value={code}>
                {code} - {PROVINCES_AND_TERRITORIES[code].name}
              </option>
            ))}
          </select>
        </div>

        {/* Gender Selection */}
        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
            Name / Gender Preference
          </label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value as any)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">Any (Natural Canadian Distribution)</option>
            <option value="neutral">Gender-Neutral Only</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>
        </div>

        {/* Age Range */}
        <div className="sm:col-span-2">
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 flex justify-between">
            <span>Age Range Filter:</span>
            <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">{minAge} - {maxAge} years</span>
          </label>
          <div className="flex items-center gap-3 pt-1">
            <input
              type="range"
              min="18"
              max="90"
              value={minAge}
              onChange={(e) => setMinAge(Math.min(Number(e.target.value), maxAge - 1))}
              className="w-full accent-emerald-600"
            />
            <input
              type="range"
              min="18"
              max="90"
              value={maxAge}
              onChange={(e) => setMaxAge(Math.max(Number(e.target.value), minAge + 1))}
              className="w-full accent-emerald-600"
            />
          </div>
        </div>
      </div>

      {/* Active Detailed Identity Card */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-4">
            <img
              src={currentProfile.avatarUrl}
              alt={currentProfile.fullName}
              className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 shadow-xs"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">{currentProfile.fullName}</h2>
                <button
                  onClick={() => toggleLock('name')}
                  title={lockedFields['name'] ? 'Unlock name' : 'Lock name'}
                  className="p-1 rounded text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  {lockedFields['name'] ? <Lock className="w-4 h-4 text-emerald-500" /> : <Unlock className="w-4 h-4" />}
                </button>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                @{currentProfile.username} • Born: {currentProfile.dateOfBirth} ({currentProfile.age} yrs)
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleRegenerateSingle('name')}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 transition"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Name
            </button>
            <button
              onClick={() => handleRegenerateSingle('address')}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 transition"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Address
            </button>
            <button
              onClick={() => handleRegenerateSingle('email')}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 transition"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Email
            </button>
          </div>
        </div>

        {/* Detailed Fields Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          {/* Email */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80">
            <div className="flex items-center justify-between text-slate-400 font-semibold mb-1">
              <span>Email Address</span>
              <button onClick={() => toggleLock('email')} className="p-1">
                {lockedFields['email'] ? <Lock className="w-3.5 h-3.5 text-emerald-500" /> : <Unlock className="w-3.5 h-3.5" />}
              </button>
            </div>
            <div className="font-mono text-slate-800 dark:text-slate-200 truncate">{currentProfile.email}</div>
            <div className="mt-2 flex justify-end">
              <button
                onClick={() => handleCopy(currentProfile.email, 'Email')}
                className="text-slate-500 hover:text-emerald-600 flex items-center gap-1 text-[11px]"
              >
                {copiedKey === 'Email' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />} Copy
              </button>
            </div>
          </div>

          {/* Phone */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80">
            <div className="flex items-center justify-between text-slate-400 font-semibold mb-1">
              <span>Canadian Phone</span>
              <button onClick={() => toggleLock('phone')} className="p-1">
                {lockedFields['phone'] ? <Lock className="w-3.5 h-3.5 text-emerald-500" /> : <Unlock className="w-3.5 h-3.5" />}
              </button>
            </div>
            <div className="font-mono text-slate-800 dark:text-slate-200">{currentProfile.phoneFormatted}</div>
            <div className="mt-2 flex justify-end">
              <button
                onClick={() => handleCopy(currentProfile.phoneFormatted, 'Phone')}
                className="text-slate-500 hover:text-emerald-600 flex items-center gap-1 text-[11px]"
              >
                {copiedKey === 'Phone' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />} Copy
              </button>
            </div>
          </div>

          {/* Address Line 1 */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80">
            <div className="flex items-center justify-between text-slate-400 font-semibold mb-1">
              <span>Street Address</span>
              <button onClick={() => toggleLock('address')} className="p-1">
                {lockedFields['address'] ? <Lock className="w-3.5 h-3.5 text-emerald-500" /> : <Unlock className="w-3.5 h-3.5" />}
              </button>
            </div>
            <div className="text-slate-800 dark:text-slate-200">
              {currentProfile.address.addressLine1} {currentProfile.address.unitOrApt ? `(${currentProfile.address.unitOrApt})` : ''}
            </div>
            <div className="mt-2 flex justify-end">
              <button
                onClick={() => handleCopy(currentProfile.address.addressLine1, 'Address Line 1')}
                className="text-slate-500 hover:text-emerald-600 flex items-center gap-1 text-[11px]"
              >
                {copiedKey === 'Address Line 1' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />} Copy
              </button>
            </div>
          </div>

          {/* City & Province */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80">
            <div className="text-slate-400 font-semibold mb-1">City & Province</div>
            <div className="text-slate-800 dark:text-slate-200">
              {currentProfile.address.city}, {currentProfile.address.provinceCode} ({currentProfile.address.province})
            </div>
            <div className="mt-2 flex justify-end">
              <button
                onClick={() => handleCopy(`${currentProfile.address.city}, ${currentProfile.address.provinceCode}`, 'City & Prov')}
                className="text-slate-500 hover:text-emerald-600 flex items-center gap-1 text-[11px]"
              >
                {copiedKey === 'City & Prov' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />} Copy
              </button>
            </div>
          </div>

          {/* Postal Code */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80">
            <div className="text-slate-400 font-semibold mb-1">Canadian Postal Code</div>
            <div className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
              {currentProfile.address.postalCode}
            </div>
            <div className="mt-2 flex justify-end">
              <button
                onClick={() => handleCopy(currentProfile.address.postalCode, 'Postal Code')}
                className="text-slate-500 hover:text-emerald-600 flex items-center gap-1 text-[11px]"
              >
                {copiedKey === 'Postal Code' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />} Copy
              </button>
            </div>
          </div>

          {/* Company & Title */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80">
            <div className="text-slate-400 font-semibold mb-1">Company & Job Title</div>
            <div className="text-slate-800 dark:text-slate-200 truncate">
              {currentProfile.jobTitle} • {currentProfile.company}
            </div>
            <div className="mt-2 flex justify-end">
              <button
                onClick={() => handleCopy(`${currentProfile.jobTitle} at ${currentProfile.company}`, 'Company')}
                className="text-slate-500 hover:text-emerald-600 flex items-center gap-1 text-[11px]"
              >
                {copiedKey === 'Company' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />} Copy
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bulk Generator & Export Section */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-emerald-500" />
              <span>Bulk Dataset Generation</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Generate up to 10,000 fictional Canadian profiles with non-blocking chunked processing.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {[10, 100, 500, 1000, 5000].map((count) => (
              <button
                key={count}
                onClick={() => setBulkCount(count)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${bulkCount === count
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                  }`}
              >
                {count.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        {/* Action Button & Progress */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={handleStartBulk}
            disabled={isGeneratingBulk}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 disabled:opacity-50 transition"
          >
            {isGeneratingBulk ? `Generating (${bulkProgress}%)...` : `Generate ${bulkCount.toLocaleString()} Canadian Profiles`}
          </button>

          {isGeneratingBulk && (
            <div className="w-full sm:flex-1 bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-emerald-600 h-2.5 rounded-full transition-all duration-150"
                style={{ width: `${bulkProgress}%` }}
              />
            </div>
          )}
        </div>

        {/* Bulk Export Buttons */}
        {bulkIdentities.length > 0 && (
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Generated: {bulkIdentities.length.toLocaleString()} profiles ready
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => downloadFile(identitiesToJSON(bulkIdentities), `canadian-profiles-${bulkIdentities.length}.json`, 'application/json')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-semibold text-slate-700 dark:text-slate-200"
              >
                <FileCode className="w-3.5 h-3.5 text-blue-500" /> JSON
              </button>
              <button
                onClick={() => downloadFile(identitiesToCSV(bulkIdentities), `canadian-profiles-${bulkIdentities.length}.csv`, 'text/csv')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-semibold text-slate-700 dark:text-slate-200"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-500" /> CSV
              </button>
              <button
                onClick={() => downloadFile(identitiesToSQL(bulkIdentities), `canadian-profiles-${bulkIdentities.length}.sql`, 'text/plain')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-semibold text-slate-700 dark:text-slate-200"
              >
                <FileText className="w-3.5 h-3.5 text-purple-500" /> SQL Inserts
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}