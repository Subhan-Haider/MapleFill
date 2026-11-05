import React, { useState } from 'react';
import {
  generateRelationalSeedData,
  formatAsSQL,
  formatAsMongoDB,
  DatabaseDialect,
  RelationalDataset,
} from '@maplefill/database-seeder';
import { useMapleStore } from '../store/useMapleStore';
import {
  Database,
  Sparkles,
  Copy,
  Check,
  Download,
  FileCode,
  FileText,
  Layers,
  ArrowRight
} from 'lucide-react';

export default function DatabaseSeedGeneratorPage() {
  const { addClipboardItem, addToast } = useMapleStore();

  const [dialect, setDialect] = useState<DatabaseDialect>('postgres');
  const [customerCount, setCustomerCount] = useState(10);
  const [productCount, setProductCount] = useState(15);
  const [orderCount, setOrderCount] = useState(25);

  const [dataset, setDataset] = useState<RelationalDataset>(() =>
    generateRelationalSeedData({
      customerCount: 10,
      productCount: 15,
      orderCount: 25,
      dialect: 'postgres',
    })
  );

  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    const fresh = generateRelationalSeedData({
      customerCount,
      productCount,
      orderCount,
      dialect,
    });
    setDataset(fresh);
    addToast({
      type: 'success',
      title: 'Database Seeds Generated',
      description: `Generated ${fresh.customers.length} customers, ${fresh.products.length} products, and ${fresh.orders.length} orders with consistent foreign keys.`,
    });
  };

  const formattedOutput = dialect === 'mongodb' ? formatAsMongoDB(dataset) : formatAsSQL(dataset, dialect);

  const handleCopy = () => {
    navigator.clipboard.writeText(formattedOutput);
    setCopied(true);
    addClipboardItem({
      type: 'db_seed',
      label: `DB Seed (${dialect.toUpperCase()}) - ${dataset.orders.length} orders`,
      value: formattedOutput,
      isPinned: false,
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadFile = () => {
    const ext = dialect === 'mongodb' ? 'json' : 'sql';
    const blob = new Blob([formattedOutput], { type: dialect === 'mongodb' ? 'application/json' : 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `seed-${dialect}-${Date.now()}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <span>Relational Database Seeder</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-400 border border-purple-300 dark:border-purple-800">
              Foreign Key Integrity
            </span>
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Generate production-grade relational seed data for PostgreSQL, MySQL, SQLite, and MongoDB with foreign keys across Canadian customers, products, and order lines.
          </p>
        </div>

        <button
          onClick={handleGenerate}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 transition"
        >
          <Sparkles className="w-4 h-4" />
          <span>Generate Seeds</span>
        </button>
      </div>

      {/* Dialect Chooser & Counts */}
      <div className="p-4 lg:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div>
          <label className="font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
            Target Database Dialect
          </label>
          <select
            value={dialect}
            onChange={(e) => setDialect(e.target.value as any)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="postgres">PostgreSQL (.sql)</option>
            <option value="mysql">MySQL (.sql)</option>
            <option value="sqlite">SQLite (.sql)</option>
            <option value="mongodb">MongoDB Documents (.json)</option>
          </select>
        </div>

        <div>
          <label className="font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
            Canadian Customers: <span className="font-mono text-emerald-600 font-bold">{customerCount}</span>
          </label>
          <input
            type="range"
            min="5"
            max="100"
            value={customerCount}
            onChange={(e) => setCustomerCount(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </div>

        <div>
          <label className="font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
            Catalog Products: <span className="font-mono text-emerald-600 font-bold">{productCount}</span>
          </label>
          <input
            type="range"
            min="5"
            max="100"
            value={productCount}
            onChange={(e) => setProductCount(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </div>

        <div>
          <label className="font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
            Orders Placed: <span className="font-mono text-emerald-600 font-bold">{orderCount}</span>
          </label>
          <input
            type="range"
            min="10"
            max="200"
            value={orderCount}
            onChange={(e) => setOrderCount(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </div>
      </div>

      {/* Relational Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="text-slate-400 font-semibold">Customers Table</div>
          <div className="text-xl font-bold text-slate-900 dark:text-white mt-1">{dataset.customers.length} Rows</div>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="text-slate-400 font-semibold">Products Table</div>
          <div className="text-xl font-bold text-slate-900 dark:text-white mt-1">{dataset.products.length} Rows</div>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="text-slate-400 font-semibold">Orders (FK Verified)</div>
          <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">{dataset.orders.length} Rows</div>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="text-slate-400 font-semibold">Order Items</div>
          <div className="text-xl font-bold text-purple-600 dark:text-purple-400 mt-1">{dataset.orderItems.length} Rows</div>
        </div>
      </div>

      {/* Output Viewer */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-bold text-slate-900 dark:text-white">
              Generated {dialect.toUpperCase()} Output
            </span>
            <span className="text-slate-400">
              ({formattedOutput.split('\n').length} lines)
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-semibold transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>Copy SQL</span>
            </button>
            <button
              onClick={downloadFile}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-semibold transition"
            >
              <Download className="w-3.5 h-3.5 text-purple-500" />
              <span>Download File</span>
            </button>
          </div>
        </div>

        <pre className="p-4 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto max-h-[480px] overflow-y-auto leading-relaxed border border-slate-800">
          {formattedOutput}
        </pre>
      </div>
    </div>
  );
}

