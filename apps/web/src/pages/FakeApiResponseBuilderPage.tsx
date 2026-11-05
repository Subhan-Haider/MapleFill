import React, { useState } from 'react';
import { buildPresetApiResponse, PresetApiResponse } from '@maplefill/api-builder';
import {
  FileCode,
  Sparkles,
  Copy,
  Check,
  Download,
  Play,
  Clock,
  ArrowRight
} from 'lucide-react';
import { useMapleStore } from '../store/useMapleStore';

const PRESET_OPTIONS = [
  { key: 'get_users', label: 'GET /api/v1/users', method: 'GET', desc: 'Canadian identities with addresses' },
  { key: 'get_products', label: 'GET /api/v1/products', method: 'GET', desc: 'Canadian merchandise catalog' },
  { key: 'get_orders', label: 'GET /api/v1/orders', method: 'GET', desc: 'Customer orders with line items & CAD currency' },
  { key: 'post_order', label: 'POST /api/v1/orders', method: 'POST', desc: 'Order creation 201 response' },
  { key: 'get_transactions', label: 'GET /api/v1/transactions', method: 'GET', desc: 'Bank & debit transactions' },
];

export default function FakeApiResponseBuilderPage() {
  const { addClipboardItem, addToast } = useMapleStore();

  const [selectedPreset, setSelectedPreset] = useState('get_users');
  const [recordCount, setRecordCount] = useState(5);
  const [statusCode, setStatusCode] = useState(200);
  const [simulationDelay, setSimulationDelay] = useState(200);
  const [isSimulating, setIsSimulating] = useState(false);

  const [responseObj, setResponseObj] = useState<PresetApiResponse>(() =>
    buildPresetApiResponse('get_users', 5)
  );
  const [copied, setCopied] = useState(false);

  const handleSelectPreset = (key: string) => {
    setSelectedPreset(key);
    const built = buildPresetApiResponse(key, recordCount);
    setStatusCode(built.statusCode);
    setResponseObj(built);
  };

  const handleSimulateCall = () => {
    setIsSimulating(true);
    setTimeout(() => {
      const fresh = buildPresetApiResponse(selectedPreset, recordCount);
      fresh.statusCode = statusCode;
      setResponseObj(fresh);
      setIsSimulating(false);
      addToast({
        type: 'success',
        title: `${fresh.method} ${fresh.endpoint} — ${statusCode}`,
        description: `Simulated mock response with ${simulationDelay}ms network latency.`,
      });
    }, simulationDelay);
  };

  const handleCopyBody = () => {
    const text = JSON.stringify(responseObj.body, null, 2);
    navigator.clipboard.writeText(text);
    setCopied(true);
    addClipboardItem({
      type: 'api',
      label: `${responseObj.method} ${responseObj.endpoint} (${statusCode})`,
      value: text,
      isPinned: false,
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadFile = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'application/json' });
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
            <span>Fake API Response Builder</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
              Mock Server Preview
            </span>
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Build mock HTTP responses with realistic status codes, custom delays, response headers, and Canadian data payloads.
          </p>
        </div>

        <button
          onClick={handleSimulateCall}
          disabled={isSimulating}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 disabled:opacity-50 transition"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>{isSimulating ? 'Sending Request...' : 'Simulate API Request'}</span>
        </button>
      </div>

      {/* Preset Chooser Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {PRESET_OPTIONS.map((opt) => (
          <button
            key={opt.key}
            onClick={() => handleSelectPreset(opt.key)}
            className={`p-3.5 rounded-2xl border text-left transition ${
              selectedPreset === opt.key
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 ring-2 ring-emerald-500/20 shadow-xs'
                : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span
                className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                  opt.method === 'GET'
                    ? 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400'
                    : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400'
                }`}
              >
                {opt.method}
              </span>
              <span className="font-mono text-[10px] text-slate-400">REST</span>
            </div>
            <div className="font-mono text-xs font-bold text-slate-900 dark:text-white truncate">
              {opt.label}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
              {opt.desc}
            </div>
          </button>
        ))}
      </div>

      {/* Request Options Bar */}
      <div className="p-4 lg:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div>
          <label className="font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
            HTTP Status Code
          </label>
          <select
            value={statusCode}
            onChange={(e) => setStatusCode(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono font-bold text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value={200}>200 OK</option>
            <option value={201}>201 Created</option>
            <option value={400}>400 Bad Request</option>
            <option value={401}>401 Unauthorized</option>
            <option value={404}>404 Not Found</option>
            <option value={500}>500 Internal Server Error</option>
          </select>
        </div>

        <div>
          <label className="font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
            Simulated Latency Delay
          </label>
          <select
            value={simulationDelay}
            onChange={(e) => setSimulationDelay(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value={0}>0ms (Instant)</option>
            <option value={200}>200ms (Fast Broadband)</option>
            <option value={500}>500ms (Standard Mobile)</option>
            <option value={1200}>1,200ms (High Latency Simulation)</option>
          </select>
        </div>

        <div>
          <label className="font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
            Record Count
          </label>
          <select
            value={recordCount}
            onChange={(e) => {
              const c = Number(e.target.value);
              setRecordCount(c);
              setResponseObj(buildPresetApiResponse(selectedPreset, c));
            }}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value={3}>3 Records</option>
            <option value={5}>5 Records</option>
            <option value={15}>15 Records</option>
            <option value={30}>30 Records</option>
          </select>
        </div>
      </div>

      {/* Response Viewer */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <span
              className={`font-mono font-bold text-xs px-2.5 py-1 rounded-lg ${
                statusCode >= 200 && statusCode < 300
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400'
                  : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-400'
              }`}
            >
              Status: {statusCode}
            </span>
            <span className="font-mono text-xs text-slate-600 dark:text-slate-300 font-semibold">
              {responseObj.method} {responseObj.endpoint}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={handleCopyBody}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-semibold transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>Copy Response</span>
            </button>
            <button
              onClick={() => downloadFile(JSON.stringify(responseObj, null, 2), `api-response-${responseObj.endpoint.replace(/\//g, '_')}.json`)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-semibold transition"
            >
              <Download className="w-3.5 h-3.5 text-blue-500" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Response Headers */}
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/60 font-mono text-[11px] text-slate-500 space-y-0.5">
          {Object.entries(responseObj.headers).map(([k, v]) => (
            <div key={k}>
              <span className="text-slate-700 dark:text-slate-300 font-semibold">{k}:</span> {v}
            </div>
          ))}
        </div>

        {/* Body Preview */}
        <pre className="p-4 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto max-h-[460px] overflow-y-auto leading-relaxed border border-slate-800">
          {JSON.stringify(responseObj.body, null, 2)}
        </pre>
      </div>
    </div>
  );
}

