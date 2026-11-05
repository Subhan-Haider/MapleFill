import React, { useState } from 'react';
import { maskSensitiveData, restoreOriginalData, MaskResult } from '@maplefill/privacy';
import { useMapleStore } from '../store/useMapleStore';
import {
  Lock,
  Unlock,
  ShieldCheck,
  Sparkles,
  Copy,
  Check,
  RotateCcw,
  Eye,
  CheckCircle2,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';

const SAMPLE_SENSITIVE_TEXT = `Customer Support Ticket #CAN-89104
Customer Name: Alexander Dupont
Contact Email: alex.dupont@realcorporatebank.ca
Direct Phone: (416) 987-6543
Residential Address: 452 King St W, Apt 4B, Toronto, ON M5V 1L7
Social Insurance Number (SIN): 046-281-994
Billing Note: Card holder requested statement forwarding to Montreal office.`;

export default function PrivacyTestModePage() {
  const { addToast } = useMapleStore();

  const [inputText, setInputText] = useState(SAMPLE_SENSITIVE_TEXT);
  const [maskResult, setMaskResult] = useState<MaskResult | null>(null);
  const [activeTab, setActiveTab] = useState<'preview' | 'diff'>('preview');
  const [copied, setCopied] = useState(false);

  const handleMask = () => {
    const result = maskSensitiveData(inputText);
    setMaskResult(result);
    addToast({
      type: 'success',
      title: 'Sensitive PII Anonymized',
      description: `Replaced ${result.matches.length} sensitive items with fictional Canadian data.`,
    });
  };

  const handleRestore = () => {
    if (!maskResult) return;
    const restored = restoreOriginalData(maskResult.maskedText, maskResult.matches);
    setInputText(restored);
    setMaskResult(null);
    addToast({
      type: 'info',
      title: 'Original Data Restored',
      description: 'Restored original text from local memory mapping.',
    });
  };

  const handleCopyMasked = () => {
    if (!maskResult) return;
    navigator.clipboard.writeText(maskResult.maskedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <span>Privacy Test Mode & PII Anonymizer</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-400 border border-rose-300 dark:border-rose-800">
              Client-Side Masking
            </span>
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Replace real personal details with realistic fictional Canadian test data for staging demonstrations, QA testing, and developer documentation.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleMask}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 transition"
          >
            <Lock className="w-4 h-4" />
            <span>Anonymize PII</span>
          </button>
          {maskResult && (
            <button
              onClick={handleRestore}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs transition"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Restore Original</span>
            </button>
          )}
        </div>
      </div>

      {/* Editor & Masking Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Source Input */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Raw Production / Staging Text
            </label>
            <button
              onClick={() => setInputText(SAMPLE_SENSITIVE_TEXT)}
              className="text-xs text-emerald-600 hover:underline font-semibold"
            >
              Load Sample Data
            </button>
          </div>
          <textarea
            rows={14}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="w-full font-mono text-xs p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 leading-relaxed"
            placeholder="Paste text containing names, emails, phones, or postal codes..."
          />
        </div>

        {/* Anonymized Output */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-bold text-slate-900 dark:text-white">Anonymized Test Result</span>
                {maskResult && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">
                    {maskResult.matches.length} Replacements
                  </span>
                )}
              </div>

              {maskResult && (
                <button
                  onClick={handleCopyMasked}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-xs font-semibold transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copy</span>
                </button>
              )}
            </div>

            {maskResult ? (
              <pre className="mt-3 p-3.5 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto max-h-[300px] overflow-y-auto leading-relaxed border border-slate-800 whitespace-pre-wrap">
                {maskResult.maskedText}
              </pre>
            ) : (
              <div className="text-center py-24 text-slate-400 text-xs">
                Click "Anonymize PII" to replace real emails, phone numbers, postal codes, and SINs with safe Canadian test data.
              </div>
            )}
          </div>

          {/* Replacement Audit Table */}
          {maskResult && maskResult.matches.length > 0 && (
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300">Replacement Mapping:</div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 text-[11px] max-h-36 overflow-y-auto pr-1">
                {maskResult.matches.map((m) => (
                  <div key={m.id} className="py-1.5 flex items-center justify-between font-mono">
                    <span className="text-rose-500 truncate max-w-[160px] line-through">{m.originalValue}</span>
                    <ArrowRight className="w-3 h-3 text-slate-400 shrink-0 mx-1" />
                    <span className="text-emerald-500 truncate max-w-[200px] font-bold">{m.maskedValue}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

