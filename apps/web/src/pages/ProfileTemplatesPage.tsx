import React, { useState } from 'react';
import { useMapleStore } from '../store/useMapleStore';
import { ProfileTemplate, FieldDetectionType, CanadianProvinceCode } from '@maplefill/shared';
import { generateCanadianIdentity } from '@maplefill/generator';
import {
  Layers,
  Sparkles,
  Plus,
  Trash2,
  Copy,
  Check,
  ArrowRight,
  UserCheck
} from 'lucide-react';

export default function ProfileTemplatesPage() {
  const { templates, addTemplate, deleteTemplate, setCurrentProfile, addToast } = useMapleStore();

  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState<'business' | 'consumer' | 'testing' | 'custom'>('custom');
  const [newProvince, setNewProvince] = useState<CanadianProvinceCode | 'random'>('random');

  const handleApplyTemplate = (tmpl: ProfileTemplate) => {
    const ident = generateCanadianIdentity({
      province: tmpl.provincePreference === 'random' ? 'all' : tmpl.provincePreference,
    });
    setCurrentProfile(ident);
    addToast({
      type: 'success',
      title: 'Template Activated',
      description: `Loaded new identity for "${tmpl.name}".`,
    });
  };

  const handleCreateTemplate = () => {
    if (!newTitle.trim()) return;
    const newTmpl: ProfileTemplate = {
      id: 'tmpl_' + Date.now().toString(36),
      name: newTitle.trim(),
      description: newDesc.trim() || 'Custom user testing template',
      category: newCategory,
      provincePreference: newProvince,
      fields: ['fullName', 'email', 'phone', 'addressLine1', 'city', 'province', 'postalCode'],
      isCustom: true,
    };
    addTemplate(newTmpl);
    setIsCreating(false);
    setNewTitle('');
    setNewDesc('');
    addToast({
      type: 'success',
      title: 'Template Created',
      description: `Saved "${newTmpl.name}" to your templates.`,
    });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <span>Identity Profile Templates</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-400 border border-teal-300 dark:border-teal-800">
              {templates.length} Templates
            </span>
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Pre-configured Canadian personas for e-commerce checkouts, Quebec Francophone localization, and software automation testing.
          </p>
        </div>

        <button
          onClick={() => setIsCreating(!isCreating)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 transition"
        >
          <Plus className="w-4 h-4" />
          <span>{isCreating ? 'Close Creator' : 'Create Custom Template'}</span>
        </button>
      </div>

      {/* Creation Drawer */}
      {isCreating && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-500/50 shadow-md space-y-4 animate-scale-in">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">
            Create Custom Profile Template
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Template Name</label>
              <input
                type="text"
                placeholder="e.g. Ontario FinTech Customer"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Description</label>
              <input
                type="text"
                placeholder="e.g. Specialized checkout persona"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="consumer">Consumer E-Commerce</option>
                <option value="business">Corporate / B2B</option>
                <option value="testing">Software QA</option>
                <option value="custom">Custom</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Province Preference</label>
              <select
                value={newProvince}
                onChange={(e) => setNewProvince(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="random">Random Province</option>
                <option value="ON">Ontario (ON)</option>
                <option value="QC">Quebec (QC)</option>
                <option value="BC">British Columbia (BC)</option>
                <option value="AB">Alberta (AB)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={handleCreateTemplate}
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition"
            >
              Save Template
            </button>
          </div>
        </div>
      )}

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {templates.map((tmpl) => (
          <div
            key={tmpl.id}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4 hover:border-emerald-500/60 transition"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                  {tmpl.category}
                </span>
                {tmpl.isCustom && (
                  <button
                    onClick={() => deleteTemplate(tmpl.id)}
                    className="p-1 text-slate-400 hover:text-rose-500"
                    title="Delete template"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                {tmpl.name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                {tmpl.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-3">
                {tmpl.fields.map((f) => (
                  <span
                    key={f}
                    className="px-2 py-0.5 rounded-md bg-slate-50 dark:bg-slate-800/80 text-[10px] font-mono text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-800"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                Region: <strong className="text-slate-700 dark:text-slate-300">{tmpl.provincePreference || 'All Canada'}</strong>
              </span>

              <button
                onClick={() => handleApplyTemplate(tmpl)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Apply Persona</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

