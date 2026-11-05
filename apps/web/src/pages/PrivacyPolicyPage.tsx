import React from 'react';
import { ShieldCheck, Lock, EyeOff, ServerOff, DatabaseZap } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="space-y-8 animate-fade-in max-w-4xl text-slate-800 dark:text-slate-200">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
          <span>Privacy Policy & Security Model</span>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
            Privacy-First
          </span>
        </h1>
        <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Last updated: 2026. MapleFill is architected from the ground up with local execution, zero telemetry, and complete user privacy.
        </p>
      </div>

      {/* 4 Pillars of MapleFill Privacy */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
            <ServerOff className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">100% Client-Side Computation</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            All test data generation, Canadian postal code algorithms, and form inspection routines run in your browser sandbox. No backend servers receive your inputs.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
          <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
            <EyeOff className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Zero Telemetry or Analytics</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            MapleFill contains no third-party tracking scripts, cookies, or remote analytics beacons. Your usage patterns and testing domains remain private.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
          <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
            <Lock className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Explicit Activation Only</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            The browser extension will only scan or modify web forms when you explicitly click the AutoFill button or use the registered keyboard shortcut.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
          <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
            <DatabaseZap className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Strictly Fictional Test Data</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            All generated identities, phone numbers (555-01XX), and emails (example.com/net/org) are synthetic and must never be represented as real-world identities.
          </p>
        </div>
      </div>

      {/* Disclaimers & Legal Notice */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
        <h3 className="font-bold text-sm text-slate-900 dark:text-white">Fictional Data Disclaimer</h3>
        <p>
          MapleFill is a developer testing utility. Generated names, addresses, emails, phone numbers, and company titles are synthetically assembled and are not intended to represent actual living persons, active residences, or active telephone accounts.
        </p>
        <p>
          Users must only use MapleFill on software applications, websites, and development environments where they are authorized to conduct software quality assurance and testing.
        </p>
      </div>
    </div>
  );
}

