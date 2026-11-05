import React from 'react';
import {
  BookOpen,
  Code,
  ShieldCheck,
  Zap,
  MapPin,
  Phone,
  Database,
  ExternalLink,
  Download
} from 'lucide-react';

export default function DocumentationPage() {
  return (
    <div className="space-y-8 animate-fade-in max-w-4xl text-slate-800 dark:text-slate-200">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
          <span>MapleFill Technical Documentation</span>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
            v1.0.0
          </span>
        </h1>
        <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Complete guide to Canadian test data generation, browser autofill architecture, and form inspection algorithms.
        </p>
      </div>

      {/* Table of Contents */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm text-xs space-y-2">
        <div className="font-bold uppercase tracking-wider text-slate-400 text-[10px]">Jump to Section</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-emerald-600 dark:text-emerald-400 font-semibold">
          <a href="#canadian-postal" className="hover:underline">1. Canadian Postal Code Syntax & FSA Rules</a>
          <a href="#nanpa-phones" className="hover:underline">2. NANPA Safe Fictional Telephone Numbers</a>
          <a href="#autofill-engine" className="hover:underline">3. Smart AutoFill & Framework State Hooks</a>
          <a href="#extension-install" className="hover:underline">4. Chromium Browser Extension Setup</a>
        </div>
      </div>

      {/* Section 1: Canadian Postal Code Rules */}
      <section id="canadian-postal" className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-base">
          <MapPin className="w-5 h-5" />
          <h2>1. Canadian Postal Code Architecture</h2>
        </div>
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          Canadian postal codes use an alphanumeric 6-character structure in the format <code>A1A 1A1</code>. The code is divided into two distinct triplets separated by a space:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <strong className="text-slate-900 dark:text-white">Forward Sortation Area (FSA):</strong>
            <p className="text-slate-500 mt-1 text-[11px]">
              The first 3 characters (e.g. <code>M5V</code>). The first letter identifies the province or major metropolitan zone:
            </p>
            <ul className="mt-2 space-y-0.5 text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
              <li>ON: K, L, M, N, P</li>
              <li>QC: G, H, J</li>
              <li>BC: V | AB: T | MB: R | SK: S</li>
              <li>NS: B | NB: E | NL: A | PE: C</li>
              <li>NT / NU: X | YT: Y</li>
            </ul>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <strong className="text-slate-900 dark:text-white">Local Delivery Unit (LDU):</strong>
            <p className="text-slate-500 mt-1 text-[11px]">
              The final 3 characters (e.g. <code>2T6</code>). Represents a specific street block, apartment building, or commercial office.
            </p>
            <div className="mt-3 p-2 rounded bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 text-[10px]">
              <strong>Excluded Letters:</strong> Letters <code>D</code>, <code>F</code>, <code>I</code>, <code>O</code>, <code>Q</code>, and <code>U</code> are never used anywhere in Canadian postal codes to prevent optical character recognition (OCR) confusion.
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Safe Fictional Phone Numbers */}
      <section id="nanpa-phones" className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-base">
          <Phone className="w-5 h-5" />
          <h2>2. NANPA Safe Fictional Telephone Numbers</h2>
        </div>
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          Under the North American Numbering Plan (NANPA), numbers with the central office exchange <code>555</code> and subscriber numbers between <code>0100</code> and <code>0199</code> are officially reserved for fictional television, film, and software testing purposes.
        </p>

        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs font-mono">
          <div className="text-slate-400 text-[10px] uppercase mb-1">Standard MapleFill Formula:</div>
          <div className="text-emerald-600 dark:text-emerald-400 font-bold">
            +1 [Canadian Area Code] 555-01XX
          </div>
          <div className="text-slate-500 text-[11px] mt-1 font-sans">
            Guaranteed safe: will never ring or deliver SMS to real mobile subscribers.
          </div>
        </div>
      </section>

      {/* Section 3: Smart AutoFill Engine */}
      <section id="autofill-engine" className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-base">
          <Zap className="w-5 h-5" />
          <h2>3. Framework-Safe Form AutoFill Engine</h2>
        </div>
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          Modern React (16+), Vue, and Angular applications track input state using custom property getters and setters on DOM elements. Setting <code>element.value = '...'</code> directly fails to trigger component re-renders. MapleFill bypasses this via:
        </p>

        <pre className="p-4 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto border border-slate-800">
{`// Prototype descriptor override
const valueSetter = Object.getOwnPropertyDescriptor(
  window.HTMLInputElement.prototype,
  'value'
)?.set;

valueSetter?.call(element, value);

// Synthetic event bubbling
element.dispatchEvent(new Event('input', { bubbles: true }));
element.dispatchEvent(new Event('change', { bubbles: true }));
element.dispatchEvent(new Event('blur', { bubbles: true }));`}
        </pre>
      </section>

      {/* Section 4: Extension Setup */}
      <section id="extension-install" className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-base">
          <Code className="w-5 h-5" />
          <h2>4. Chromium Browser Extension Setup</h2>
        </div>
        <div className="text-xs space-y-2 text-slate-600 dark:text-slate-400">
          <p>To load the MapleFill browser extension in Chrome, Edge, or Brave:</p>
          <ol className="list-decimal list-inside space-y-1.5 pl-2 font-medium text-slate-700 dark:text-slate-300">
            <li>Run <code>pnpm --filter @maplefill/extension build</code> to compile the extension.</li>
            <li>Open your browser and navigate to <code>chrome://extensions</code> (or <code>edge://extensions</code>).</li>
            <li>Enable <strong>Developer mode</strong> in the top right toggle.</li>
            <li>Click <strong>Load unpacked</strong> and select the <code>apps/extension/dist</code> directory.</li>
            <li>Press <kbd className="font-mono bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">Ctrl+Shift+F</kbd> on any web page to trigger instant autofill!</li>
          </ol>
        </div>
      </section>
    </div>
  );
}

