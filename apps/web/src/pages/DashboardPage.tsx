import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useMapleStore } from '../store/useMapleStore';
import { PROVINCE_CODES, PROVINCES_AND_TERRITORIES } from '@maplefill/canadian-data';
import { CanadianProvinceCode } from '@maplefill/shared';
import {
  Sparkles,
  Copy,
  Check,
  MapPin,
  Mail,
  Phone,
  Building,
  Briefcase,
  Zap,
  TestTube,
  ShieldCheck,
  Download,
  ExternalLink,
  ChevronRight,
  Database,
  Code,
  Lock,
  Layers,
  Bookmark,
  ArrowUpFromLine
} from 'lucide-react';

export default function DashboardPage() {
  const {
    currentProfile,
    regenerateProfile,
    saveCurrentProfile,
    savedProfiles,
    clipboardHistory,
    templates,
    addClipboardItem,
    addToast,
    pushProfileToExtension,
    isSyncingExtension,
  } = useMapleStore();

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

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

  const handleCopyFullProfile = () => {
    const formatted = `${currentProfile.fullName}
${currentProfile.email}
${currentProfile.phoneFormatted}
${currentProfile.address.addressLine1}
${currentProfile.address.city}, ${currentProfile.address.provinceCode} ${currentProfile.address.postalCode}
Canada`;
    handleCopy(formatted, 'Full Profile');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome & Canadian Test Persona Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">🇨🇦</span>
            <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              MapleFill Developer Console
            </h1>
          </div>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400">
            Fictional Canadian test identities, smart browser autofill, form inspection & developer testing tools.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => regenerateProfile()}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 transition"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate New Persona</span>
          </button>
          <button
            onClick={saveCurrentProfile}
            className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-200 font-semibold text-xs shadow-xs transition"
          >
            <Bookmark className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Save Profile</span>
          </button>
        </div>
      </div>

      {/* Hero Active Canadian Persona Card */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-4">
            <img
              src={currentProfile.avatarUrl}
              alt={currentProfile.fullName}
              className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 shadow-xs shrink-0"
            />
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {currentProfile.fullName}
                </h2>
                <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
                  {currentProfile.address.provinceCode} • {currentProfile.address.province}
                </span>
                <span className="text-xs text-slate-400">({currentProfile.age} yrs)</span>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-1">
                <span>{currentProfile.jobTitle}</span>
                <span>•</span>
                <span>{currentProfile.company}</span>
              </div>
            </div>
          </div>

          {/* Quick province switcher */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400 font-medium">Switch Province:</span>
            <select
              value={currentProfile.address.provinceCode}
              onChange={(e) => regenerateProfile(e.target.value as CanadianProvinceCode)}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {PROVINCE_CODES.map((code) => (
                <option key={code} value={code}>
                  {code} - {PROVINCES_AND_TERRITORIES[code].name}
                </option>
              ))}
            </select>
            <button
              onClick={() => pushProfileToExtension()}
              disabled={isSyncingExtension}
              title="Push this persona directly to Chrome Extension"
              className="px-3 py-1.5 rounded-xl bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-700 dark:text-emerald-300 border border-emerald-600/30 font-semibold text-xs flex items-center gap-1.5 transition disabled:opacity-50"
            >
              <ArrowUpFromLine className="w-3.5 h-3.5" />
              <span>Send to Extension</span>
            </button>
            <button
              onClick={handleCopyFullProfile}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs flex items-center gap-1.5 transition"
            >
              {copiedKey === 'Full Profile' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>Copy Full</span>
            </button>
          </div>
        </div>

        {/* Persona Fields Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
          {/* Email */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80 flex items-start justify-between">
            <div className="min-w-0 pr-2">
              <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5 mb-1">
                <Mail className="w-3.5 h-3.5 text-emerald-500" />
                <span>Email (Reserved RFC Domain)</span>
              </div>
              <div className="font-mono text-xs text-slate-800 dark:text-slate-200 truncate" title={currentProfile.email}>
                {currentProfile.email}
              </div>
            </div>
            <button
              onClick={() => handleCopy(currentProfile.email, 'Email')}
              className="p-1 rounded text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
            >
              {copiedKey === 'Email' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Phone */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80 flex items-start justify-between">
            <div className="min-w-0 pr-2">
              <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5 mb-1">
                <Phone className="w-3.5 h-3.5 text-emerald-500" />
                <span>Safe Phone (555-01XX)</span>
              </div>
              <div className="font-mono text-xs text-slate-800 dark:text-slate-200">
                {currentProfile.phoneFormatted}
              </div>
            </div>
            <button
              onClick={() => handleCopy(currentProfile.phoneFormatted, 'Phone')}
              className="p-1 rounded text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
            >
              {copiedKey === 'Phone' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Address */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80 flex items-start justify-between">
            <div className="min-w-0 pr-2">
              <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5 mb-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                <span>Canadian Address</span>
              </div>
              <div className="text-xs text-slate-800 dark:text-slate-200 truncate">
                {currentProfile.address.addressLine1}
              </div>
              <div className="text-[11px] text-slate-500">
                {currentProfile.address.city}, {currentProfile.address.provinceCode}
              </div>
            </div>
            <button
              onClick={() => handleCopy(currentProfile.address.formattedAddress, 'Address')}
              className="p-1 rounded text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
            >
              {copiedKey === 'Address' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Postal Code & Safe SIN */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80 flex items-start justify-between">
            <div className="min-w-0 pr-2">
              <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5 mb-1">
                <span>Postal Code (FSA Valid)</span>
              </div>
              <div className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                {currentProfile.address.postalCode}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                Test SIN: {currentProfile.sinMasked}
              </div>
            </div>
            <button
              onClick={() => handleCopy(currentProfile.address.postalCode, 'Postal Code')}
              className="p-1 rounded text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition"
            >
              {copiedKey === 'Postal Code' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Launchpad Grid */}
      <div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
          Core Developer Tools
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Identity Studio */}
          <NavLink
            to="/identity"
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 shadow-xs hover:shadow-md transition duration-200 group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-105 transition">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-emerald-600 transition">
                Identity Profile Studio
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Customize Canadian names, ages, jobs, provinces, and bulk export to JSON, CSV, or SQL.
              </p>
            </div>
            <div className="mt-4 flex items-center text-xs font-semibold text-emerald-600 dark:text-emerald-400 gap-1">
              <span>Open Studio</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </NavLink>

          {/* Canadian Addresses */}
          <NavLink
            to="/addresses"
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 shadow-xs hover:shadow-md transition duration-200 group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3 group-hover:scale-105 transition">
                <MapPin className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 transition">
                Canadian Address Generator
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Generate authentic addresses across 13 provinces with verified FSA postal code formatting.
              </p>
            </div>
            <div className="mt-4 flex items-center text-xs font-semibold text-blue-600 dark:text-blue-400 gap-1">
              <span>Generate Addresses</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </NavLink>

          {/* Database Seeder */}
          <NavLink
            to="/db-seeder"
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 shadow-xs hover:shadow-md transition duration-200 group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-3 group-hover:scale-105 transition">
                <Database className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-purple-600 transition">
                Relational Database Seeder
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Generate consistent SQL tables & foreign keys for Customers, Products, and Orders.
              </p>
            </div>
            <div className="mt-4 flex items-center text-xs font-semibold text-purple-600 dark:text-purple-400 gap-1">
              <span>Generate Seeds</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </NavLink>

          {/* API Mock Builder */}
          <NavLink
            to="/api-mock"
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 shadow-xs hover:shadow-md transition duration-200 group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-3 group-hover:scale-105 transition">
                <Code className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-amber-600 transition">
                Fake API Response Builder
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Build mock REST responses with status codes, pagination headers, and Canadian data bodies.
              </p>
            </div>
            <div className="mt-4 flex items-center text-xs font-semibold text-amber-600 dark:text-amber-400 gap-1">
              <span>Build Responses</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </NavLink>

          {/* Privacy Test Mode */}
          <NavLink
            to="/privacy-mode"
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 shadow-xs hover:shadow-md transition duration-200 group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-3 group-hover:scale-105 transition">
                <Lock className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-rose-600 transition">
                Privacy Test Mode
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Mask real emails, Canadian SINs, phone numbers, and addresses with safe test replacements.
              </p>
            </div>
            <div className="mt-4 flex items-center text-xs font-semibold text-rose-600 dark:text-rose-400 gap-1">
              <span>Sanitize PII</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </NavLink>

          {/* Profile Templates */}
          <NavLink
            to="/templates"
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 shadow-xs hover:shadow-md transition duration-200 group flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950/80 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-3 group-hover:scale-105 transition">
                <Layers className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-teal-600 transition">
                Profile Templates
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Pre-configured Canadian templates for e-commerce, B2B procurement, and Quebec localization.
              </p>
            </div>
            <div className="mt-4 flex items-center text-xs font-semibold text-teal-600 dark:text-teal-400 gap-1">
              <span>View Templates</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </NavLink>
        </div>
      </div>

      {/* Browser Extension Status & Privacy Guarantee */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Extension Info */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-7 h-7 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xs">
                🧩
              </span>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                Chrome Extension Ready
              </h4>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              MapleFill includes a full Chromium Manifest V3 browser extension with popup, side panel, and content script engine for Chrome, Edge, and Brave.
            </p>
            <div className="mt-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 font-mono text-[11px] text-slate-700 dark:text-slate-300">
              Shortcut: <kbd className="font-bold text-emerald-600 dark:text-emerald-400">Ctrl + Shift + F</kbd> to autofill active page.
            </div>
          </div>

          <div className="pt-2 flex items-center gap-3">
            <NavLink
              to="/autofill"
              className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              Extension Guide & Setup <ExternalLink className="w-3 h-3" />
            </NavLink>
          </div>
        </div>

        {/* Privacy Card */}
        <div className="p-6 rounded-2xl bg-emerald-950/20 dark:bg-emerald-950/40 border border-emerald-500/20 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
              <ShieldCheck className="w-5 h-5" />
              <h4>Privacy-First Promise</h4>
            </div>
            <p className="text-xs text-emerald-900/80 dark:text-emerald-200/80 leading-relaxed">
              MapleFill executes 100% locally in your browser. All generation formulas, postal codes, and email patterns are computed client-side. No user data is sent across the network.
            </p>
            <ul className="mt-3 space-y-1.5 text-xs text-emerald-800 dark:text-emerald-300">
              <li>✓ No account or sign-in required</li>
              <li>✓ Offline functionality supported</li>
              <li>✓ Reserved test domains (example.com/net/org) only</li>
            </ul>
          </div>

          <NavLink
            to="/privacy-policy"
            className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            Read Full Privacy Architecture →
          </NavLink>
        </div>
      </div>
    </div>
  );
}

