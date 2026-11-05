import React, { useState } from 'react';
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
  ArrowRight
} from 'lucide-react';

export default function SmartAutoFillPage() {
  const { currentProfile } = useMapleStore();

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
          <span>Smart AutoFill Architecture</span>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
            Chromium Extension
          </span>
        </h1>
        <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Deep dive into the Canadian Smart AutoFill engine, React-controlled input dispatching, and privacy-first form filling.
        </p>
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
            to="/sandbox"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 shrink-0 transition"
          >
            <Zap className="w-4 h-4 fill-white" />
            <span>Try in Live Sandbox</span>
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
              <span>Zero network transmission — generated test identities never leave your device.</span>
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

