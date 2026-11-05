import React, { useState } from 'react';
import { generateCanadianPhone, PhoneFormat } from '@maplefill/generator';
import { PROVINCE_CODES, PROVINCES_AND_TERRITORIES } from '@maplefill/canadian-data';
import { CanadianProvinceCode } from '@maplefill/shared';
import { useMapleStore } from '../store/useMapleStore';
import {
  Phone,
  Sparkles,
  Copy,
  Check,
  Download,
  ShieldCheck,
  FileSpreadsheet,
  FileCode,
  Info
} from 'lucide-react';

export default function PhoneGeneratorPage() {
  const { currentProfile, addClipboardItem, addToast } = useMapleStore();

  const [province, setProvince] = useState<CanadianProvinceCode | 'all'>(currentProfile.address.provinceCode);
  const [format, setFormat] = useState<PhoneFormat>('national');
  const [batchCount, setBatchCount] = useState(10);

  const [activePhone, setActivePhone] = useState(() =>
    generateCanadianPhone({ province: currentProfile.address.provinceCode, format: 'national' })
  );
  const [phoneList, setPhoneList] = useState([activePhone]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleGenerate = () => {
    const list = [];
    for (let i = 0; i < batchCount; i++) {
      list.push(generateCanadianPhone({ province, format }));
    }
    setActivePhone(list[0]);
    setPhoneList(list);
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
            <span>Canadian Phone Generator</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
              NANPA 555-01XX Reserved
            </span>
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Generate safe Canadian test phone numbers with real regional area codes and reserved fictional subscriber numbers.
          </p>
        </div>

        <button
          onClick={handleGenerate}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 transition"
        >
          <Sparkles className="w-4 h-4" />
          <span>Generate Phone Numbers</span>
        </button>
      </div>

      {/* Control Panel */}
      <div className="p-4 lg:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Province */}
        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
            Target Canadian Province
          </label>
          <select
            value={province}
            onChange={(e) => setProvince(e.target.value as any)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">Any Canadian Province (Random)</option>
            {PROVINCE_CODES.map((c) => (
              <option key={c} value={c}>
                {c} — {PROVINCES_AND_TERRITORIES[c].name} ({PROVINCES_AND_TERRITORIES[c].areaCodes.slice(0, 3).join(', ')})
              </option>
            ))}
          </select>
        </div>

        {/* Format */}
        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
            Number Formatting
          </label>
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value as any)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="national">National: (416) 555-0142</option>
            <option value="international">International: +1 416-555-0142</option>
            <option value="e164">E.164: +14165550142</option>
            <option value="hyphenated">Hyphenated: 416-555-0142</option>
            <option value="dotted">Dotted: 416.555.0142</option>
            <option value="plain">Plain digits: 4165550142</option>
          </select>
        </div>

        {/* Count */}
        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
            Quantity
          </label>
          <select
            value={batchCount}
            onChange={(e) => setBatchCount(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value={1}>1 Number</option>
            <option value={10}>10 Numbers</option>
            <option value={50}>50 Numbers</option>
            <option value={200}>200 Numbers</option>
          </select>
        </div>
      </div>

      {/* Featured Single Phone Card */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <div className="font-mono text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {activePhone.formatted}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Area Code: {activePhone.areaCode} • Reserved Exchange: {activePhone.exchange} • Fictional Suffix: {activePhone.subscriber}
              </div>
            </div>
          </div>

          <button
            onClick={() => handleCopy(activePhone.formatted, 'Active Phone')}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center gap-1.5 shadow-sm transition"
          >
            {copiedKey === 'Active Phone' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>Copy Number</span>
          </button>
        </div>

        {/* Safety Note */}
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 flex items-start gap-2.5 text-xs text-emerald-900 dark:text-emerald-200">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-emerald-800 dark:text-emerald-300">NANPA Fictional Allocation: </span>
            The North American Numbering Plan Administrator (NANPA) explicitly reserves the numbers from <code className="font-mono">555-0100</code> through <code className="font-mono">555-0199</code> for fictional use and software testing. They are not assigned to subscribers and will never connect to real telephones.
          </div>
        </div>
      </div>

      {/* Batch Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="font-bold text-base text-slate-900 dark:text-white">
            Generated Numbers ({phoneList.length})
          </h3>

          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => handleCopy(phoneList.map((p) => p.formatted).join('\n'), 'All Phones')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-semibold text-slate-700 dark:text-slate-200"
            >
              <Copy className="w-3.5 h-3.5" /> Copy All
            </button>
            <button
              onClick={() => downloadFile(JSON.stringify(phoneList, null, 2), `phones-${phoneList.length}.json`, 'application/json')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-semibold text-slate-700 dark:text-slate-200"
            >
              <FileCode className="w-3.5 h-3.5 text-blue-500" /> JSON
            </button>
            <button
              onClick={() => downloadFile(['formatted,raw,areaCode,exchange,subscriber', ...phoneList.map((p) => `"${p.formatted}","${p.raw}","${p.areaCode}","${p.exchange}","${p.subscriber}"`)].join('\n'), `phones-${phoneList.length}.csv`, 'text/csv')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-semibold text-slate-700 dark:text-slate-200"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-500" /> CSV
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {phoneList.map((item, idx) => (
            <div
              key={idx}
              className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs"
            >
              <span className="font-mono text-slate-800 dark:text-slate-200 font-semibold">{item.formatted}</span>
              <button
                onClick={() => handleCopy(item.formatted, `Phone #${idx + 1}`)}
                className="p-1 rounded text-slate-400 hover:text-emerald-600"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

