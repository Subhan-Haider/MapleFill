import React, { useState } from 'react';
import { useMapleStore } from '../store/useMapleStore';
import {
  Clipboard,
  Pin,
  Trash2,
  Search,
  Copy,
  Check,
  Download,
  Filter,
  FileCode,
  FileSpreadsheet
} from 'lucide-react';

export default function SmartClipboardPage() {
  const { clipboardHistory, togglePinClipboard, clearClipboard, addToast } = useMapleStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    addToast({
      type: 'success',
      title: 'Copied to Clipboard',
      description: text.slice(0, 60) + (text.length > 60 ? '...' : ''),
    });
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredItems = clipboardHistory.filter((item) => {
    const q = searchTerm.toLowerCase();
    return item.label.toLowerCase().includes(q) || item.value.toLowerCase().includes(q);
  });

  const downloadJSON = () => {
    const blob = new Blob([JSON.stringify(clipboardHistory, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `maplefill-clipboard-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <span>Smart Clipboard Manager</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
              {clipboardHistory.length} Entries
            </span>
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Access, pin, and search recently generated test identities, Canadian postal codes, emails, and API payloads.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={downloadJSON}
            disabled={clipboardHistory.length === 0}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs transition disabled:opacity-50"
          >
            <FileCode className="w-4 h-4 text-blue-500" />
            <span>Export History</span>
          </button>
          <button
            onClick={clearClipboard}
            disabled={clipboardHistory.length === 0}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 text-slate-600 dark:text-slate-300 font-semibold text-xs transition disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4 text-rose-500" />
            <span>Clear Unpinned</span>
          </button>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search clipboard entries..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 shadow-xs"
        />
      </div>

      {/* Clipboard List */}
      <div className="space-y-3">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <div
              key={item.id}
              className={`p-4 rounded-2xl bg-white dark:bg-slate-900 border transition duration-150 flex items-start justify-between gap-4 shadow-xs ${
                item.isPinned
                  ? 'border-emerald-500/80 bg-emerald-50/20 dark:bg-emerald-950/20'
                  : 'border-slate-200/80 dark:border-slate-800'
              }`}
            >
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-xs text-slate-800 dark:text-slate-200">
                    {item.label}
                  </span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono uppercase bg-slate-100 dark:bg-slate-800 text-slate-500">
                    {item.type}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {new Date(item.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <div className="font-mono text-xs text-slate-600 dark:text-slate-300 whitespace-pre-wrap break-all max-h-24 overflow-y-auto">
                  {item.value}
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                <button
                  onClick={() => togglePinClipboard(item.id)}
                  title={item.isPinned ? 'Unpin item' : 'Pin item'}
                  className={`p-2 rounded-xl border transition ${
                    item.isPinned
                      ? 'bg-emerald-100 dark:bg-emerald-950 border-emerald-300 dark:border-emerald-800 text-emerald-600'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Pin className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleCopy(item.value, item.id)}
                  className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-emerald-600 hover:border-emerald-500 transition"
                  title="Copy value"
                >
                  {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="p-12 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-400 text-xs">
            No clipboard entries yet. Copy any generated identity, address, or email to populate history.
          </div>
        )}
      </div>
    </div>
  );
}

