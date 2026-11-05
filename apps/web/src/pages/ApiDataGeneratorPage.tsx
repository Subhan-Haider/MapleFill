import React, { useState } from 'react';
import { generateCustomRecord, SchemaFieldDef } from '@maplefill/api-builder';
import { generateCanadianIdentity } from '@maplefill/generator';
import {
  Code,
  Sparkles,
  Copy,
  Check,
  Download,
  Plus,
  Trash2,
  FileCode,
  FileSpreadsheet
} from 'lucide-react';
import { useMapleStore } from '../store/useMapleStore';

const INITIAL_FIELDS: SchemaFieldDef[] = [
  { name: 'id', type: 'uuid' },
  { name: 'fullName', type: 'name' },
  { name: 'email', type: 'email' },
  { name: 'phone', type: 'phone' },
  { name: 'address', type: 'canadian_address' },
  { name: 'company', type: 'company' },
  { name: 'accountBalance', type: 'price', min: 100, max: 5000 },
  { name: 'status', type: 'status' },
  { name: 'createdAt', type: 'date' },
];

export default function ApiDataGeneratorPage() {
  const { addClipboardItem, addToast } = useMapleStore();

  const [schemaFields, setSchemaFields] = useState<SchemaFieldDef[]>(INITIAL_FIELDS);
  const [recordCount, setRecordCount] = useState(5);
  const [generatedData, setGeneratedData] = useState<Record<string, unknown>[]>(() =>
    Array.from({ length: 5 }).map(() => generateCustomRecord(INITIAL_FIELDS))
  );

  const [newFieldName, setNewFieldName] = useState('');
  const [newFieldType, setNewFieldType] = useState<SchemaFieldDef['type']>('string');
  const [copied, setCopied] = useState(false);

  const handleAddField = () => {
    if (!newFieldName.trim()) return;
    const cleanName = newFieldName.trim().replace(/[^a-zA-Z0-9_]/g, '');
    const updated = [...schemaFields, { name: cleanName, type: newFieldType }];
    setSchemaFields(updated);
    setNewFieldName('');
  };

  const handleRemoveField = (index: number) => {
    setSchemaFields(schemaFields.filter((_, i) => i !== index));
  };

  const handleGenerate = () => {
    const list = Array.from({ length: recordCount }).map(() =>
      generateCustomRecord(schemaFields)
    );
    setGeneratedData(list);
    addToast({
      type: 'success',
      title: 'API Data Generated',
      description: `Created ${list.length} records matching your custom schema.`,
    });
  };

  const handleCopyJSON = () => {
    const jsonStr = JSON.stringify(generatedData, null, 2);
    navigator.clipboard.writeText(jsonStr);
    setCopied(true);
    addClipboardItem({
      type: 'api',
      label: `API Data (${generatedData.length} records)`,
      value: jsonStr,
      isPinned: false,
    });
    setTimeout(() => setCopied(false), 2000);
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
            <span>API Test Data Generator</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
              Custom JSON Schema
            </span>
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Build custom API payloads and mock JSON datasets embedded with realistic Canadian addresses, phone numbers, and company identities.
          </p>
        </div>

        <button
          onClick={handleGenerate}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 transition"
        >
          <Sparkles className="w-4 h-4" />
          <span>Generate Dataset</span>
        </button>
      </div>

      {/* Editor & Preview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Schema Definition Column */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Code className="w-4 h-4 text-emerald-500" />
              <span>Schema Field Definitions</span>
            </h3>
            <span className="text-xs font-mono text-slate-400">{schemaFields.length} fields</span>
          </div>

          {/* Existing Fields */}
          <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
            {schemaFields.map((field, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs"
              >
                <div>
                  <span className="font-mono font-bold text-slate-900 dark:text-white mr-2">
                    {field.name}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 font-mono">
                    {field.type}
                  </span>
                </div>
                <button
                  onClick={() => handleRemoveField(idx)}
                  className="p-1 text-slate-400 hover:text-rose-500 transition"
                  title="Remove field"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Add Field Row */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">Add New Field:</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <input
                type="text"
                placeholder="Field name (e.g. sku)"
                value={newFieldName}
                onChange={(e) => setNewFieldName(e.target.value)}
                className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <select
                value={newFieldType}
                onChange={(e) => setNewFieldType(e.target.value as any)}
                className="px-2 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="string">string</option>
                <option value="number">number</option>
                <option value="boolean">boolean</option>
                <option value="uuid">uuid</option>
                <option value="date">date (YYYY-MM-DD)</option>
                <option value="email">email (reserved)</option>
                <option value="phone">canadian_phone</option>
                <option value="name">canadian_name</option>
                <option value="canadian_address">canadian_address (object)</option>
                <option value="company">company</option>
                <option value="price">price (CAD currency)</option>
                <option value="status">status (enum)</option>
              </select>
            </div>
            <button
              onClick={handleAddField}
              className="w-full py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs flex items-center justify-center gap-1.5 transition"
            >
              <Plus className="w-3.5 h-3.5" /> Add Field to Schema
            </button>
          </div>

          {/* Record Count Selector */}
          <div className="pt-2">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
              Record Count: <span className="font-mono text-emerald-600 font-bold">{recordCount}</span>
            </label>
            <input
              type="range"
              min="1"
              max="50"
              value={recordCount}
              onChange={(e) => setRecordCount(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </div>
        </div>

        {/* Live Preview Column */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-slate-900 dark:text-white">Live JSON Payload</span>
              <span className="text-xs text-slate-400">({generatedData.length} records)</span>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <button
                onClick={handleCopyJSON}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-semibold transition"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copy JSON</span>
              </button>
              <button
                onClick={() => downloadFile(JSON.stringify(generatedData, null, 2), `api-mock-${generatedData.length}.json`, 'application/json')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-semibold transition"
              >
                <Download className="w-3.5 h-3.5 text-blue-500" />
                <span>Export</span>
              </button>
            </div>
          </div>

          <pre className="p-4 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto max-h-[460px] overflow-y-auto leading-relaxed border border-slate-800">
            {JSON.stringify(generatedData, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}

