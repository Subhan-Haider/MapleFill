import React, { useState } from 'react';
import { generateFictionalEmail, RESERVED_TEST_DOMAINS, EmailPattern } from '@maplefill/generator';
import { useMapleStore } from '../store/useMapleStore';
import {
  Mail,
  Sparkles,
  Copy,
  Check,
  Download,
  ShieldCheck,
  FileSpreadsheet,
  FileCode,
  Info
} from 'lucide-react';

export default function EmailGeneratorPage() {
  const { currentProfile, addClipboardItem, addToast } = useMapleStore();

  const [pattern, setPattern] = useState<EmailPattern>('first.last');
  const [domain, setDomain] = useState<string>('example.com');
  const [firstName, setFirstName] = useState(currentProfile.firstName);
  const [lastName, setLastName] = useState(currentProfile.lastName);
  const [appendDigits, setAppendDigits] = useState(true);
  const [batchCount, setBatchCount] = useState(10);

  const [activeEmail, setActiveEmail] = useState(() =>
    generateFictionalEmail({
      firstName: currentProfile.firstName,
      lastName: currentProfile.lastName,
      pattern: 'first.last',
      domain: 'example.com',
      appendRandomDigits: true,
    })
  );
  const [emailList, setEmailList] = useState<string[]>([activeEmail]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleGenerate = () => {
    const list: string[] = [];
    for (let i = 0; i < batchCount; i++) {
      list.push(
        generateFictionalEmail({
          firstName,
          lastName,
          pattern,
          domain,
          appendRandomDigits: appendDigits,
        })
      );
    }
    setActiveEmail(list[0]);
    setEmailList(list);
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

  const handleCopyAll = () => {
    handleCopy(emailList.join('\n'), 'All Generated Emails');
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
            <span>Safe Email Generator</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
              RFC 2606 Compliant
            </span>
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Generate safe test email addresses using reserved domains that can never accidentally email real persons or trigger SPAM filters.
          </p>
        </div>

        <button
          onClick={handleGenerate}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 transition"
        >
          <Sparkles className="w-4 h-4" />
          <span>Generate Emails</span>
        </button>
      </div>

      {/* Generator Configuration Bar */}
      <div className="p-4 lg:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Name inputs */}
        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
            Target First & Last Name
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First name"
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last name"
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Pattern */}
        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
            Email Pattern
          </label>
          <select
            value={pattern}
            onChange={(e) => setPattern(e.target.value as any)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="first.last">first.last@domain</option>
            <option value="first_last">first_last@domain</option>
            <option value="flast">flast@domain</option>
            <option value="last.first">last.first@domain</option>
            <option value="random_user">user12345@domain</option>
          </select>
        </div>

        {/* Reserved Test Domain */}
        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
            Reserved Test Domain
          </label>
          <select
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {RESERVED_TEST_DOMAINS.map((d) => (
              <option key={d} value={d}>
                @{d}
              </option>
            ))}
          </select>
        </div>

        {/* Batch & Suffix */}
        <div className="flex flex-col justify-between">
          <div>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
              Quantity
            </label>
            <select
              value={batchCount}
              onChange={(e) => setBatchCount(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value={1}>1 Address</option>
              <option value={10}>10 Addresses</option>
              <option value={50}>50 Addresses</option>
              <option value={200}>200 Addresses</option>
            </select>
          </div>
        </div>
      </div>

      {/* Featured Single Email Card */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <div className="font-mono text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                {activeEmail}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Safe fictional email • Guaranteed undeliverable
              </div>
            </div>
          </div>

          <button
            onClick={() => handleCopy(activeEmail, 'Active Email')}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center gap-1.5 shadow-sm transition"
          >
            {copiedKey === 'Active Email' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>Copy Email</span>
          </button>
        </div>

        {/* RFC Note */}
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 flex items-start gap-2.5 text-xs text-emerald-900 dark:text-emerald-200">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-emerald-800 dark:text-emerald-300">RFC 2606 Safety Guarantee: </span>
            The domains <code className="font-mono">example.com</code>, <code className="font-mono">example.net</code>, and <code className="font-mono">example.org</code> are reserved by the Internet Engineering Task Force (IETF) exclusively for documentation and testing. They will never deliver or resolve to active inboxes.
          </div>
        </div>
      </div>

      {/* Generated Batch Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="font-bold text-base text-slate-900 dark:text-white">
            Generated Batch ({emailList.length})
          </h3>

          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={handleCopyAll}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-semibold text-slate-700 dark:text-slate-200"
            >
              <Copy className="w-3.5 h-3.5" /> Copy All
            </button>
            <button
              onClick={() => downloadFile(JSON.stringify(emailList, null, 2), `emails-${emailList.length}.json`, 'application/json')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-semibold text-slate-700 dark:text-slate-200"
            >
              <FileCode className="w-3.5 h-3.5 text-blue-500" /> JSON
            </button>
            <button
              onClick={() => downloadFile(['email', ...emailList].join('\n'), `emails-${emailList.length}.csv`, 'text/csv')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-semibold text-slate-700 dark:text-slate-200"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-500" /> CSV
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {emailList.map((email, idx) => (
            <div
              key={idx}
              className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs"
            >
              <span className="font-mono text-slate-800 dark:text-slate-200 truncate pr-2">{email}</span>
              <button
                onClick={() => handleCopy(email, `Email #${idx + 1}`)}
                className="p-1 rounded text-slate-400 hover:text-emerald-600 shrink-0"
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

