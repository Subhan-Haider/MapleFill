import React, { useState } from 'react';
import { scanDomForFields } from '@maplefill/form-detection';
import { FormInspectionReport } from '@maplefill/shared';
import {
  Search,
  AlertTriangle,
  CheckCircle2,
  Download,
  Info,
  ShieldCheck,
  FileCode,
  Layers
} from 'lucide-react';

const INSPECTION_DEMO_HTML = `<form id="sample-inspected-form">
  <div>
    <label for="full_name">Contact Name</label>
    <input id="full_name" name="fullName" type="text" autocomplete="name" required minlength="2" maxlength="100" />
  </div>

  <div>
    <!-- Missing Label intentional for accessibility inspection -->
    <input id="unlabeled_phone" name="phone" type="tel" placeholder="Mobile Number" />
  </div>

  <div>
    <label for="email_addr">Email Address</label>
    <input id="email_addr" name="email" type="email" required pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$" />
  </div>

  <div>
    <label for="postal">Postal Code</label>
    <input id="postal" name="postalCode" type="text" autocomplete="postal-code" maxlength="7" />
  </div>

  <div>
    <input id="terms_agree" name="terms" type="checkbox" required />
    <label for="terms_agree">Accept Terms and Conditions</label>
  </div>
</form>`;

export default function FormInspectorPage() {
  const [htmlContent, setHtmlContent] = useState(INSPECTION_DEMO_HTML);
  const [report, setReport] = useState<FormInspectionReport>(() => {
    const div = document.createElement('div');
    div.innerHTML = INSPECTION_DEMO_HTML;
    return scanDomForFields(div);
  });

  const handleInspect = () => {
    const div = document.createElement('div');
    div.innerHTML = htmlContent;
    setReport(scanDomForFields(div));
  };

  const downloadJSON = () => {
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `form-inspection-report-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <span>Form Inspector & Accessibility Audit</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400 border border-blue-300 dark:border-blue-800">
              Audit Tool
            </span>
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Analyze form structure, HTML5 constraint validations, autocomplete conformance, and WCAG accessibility standards.
          </p>
        </div>

        <button
          onClick={downloadJSON}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs transition"
        >
          <FileCode className="w-4 h-4 text-blue-500" />
          <span>Export Inspection JSON</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="text-slate-400 font-semibold">Total Inputs</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{report.totalFields}</div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="text-slate-400 font-semibold">Required Fields</div>
          <div className="text-2xl font-bold text-amber-500 mt-1">{report.requiredFields}</div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="text-slate-400 font-semibold">Optional Fields</div>
          <div className="text-2xl font-bold text-slate-400 mt-1">{report.optionalFields}</div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="text-slate-400 font-semibold">Accessibility Issues</div>
          <div className="text-2xl font-bold text-rose-500 mt-1">{report.accessibilityIssues.length}</div>
        </div>
      </div>

      {/* Accessibility Audit Panel */}
      {report.accessibilityIssues.length > 0 && (
        <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 space-y-3">
          <div className="flex items-center gap-2 text-amber-800 dark:text-amber-400 font-bold text-sm">
            <AlertTriangle className="w-4 h-4" />
            <h3>Accessibility Warnings & Usability Audit ({report.accessibilityIssues.length})</h3>
          </div>
          <div className="space-y-2">
            {report.accessibilityIssues.map((issue, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-amber-200/60 dark:border-amber-800/40 text-xs flex items-start gap-2.5"
              >
                <span className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                <div>
                  <div className="font-semibold text-slate-800 dark:text-slate-200">
                    Field: <code className="font-mono text-amber-700 dark:text-amber-300">{issue.fieldName}</code> — {issue.issueType}
                  </div>
                  <div className="text-slate-600 dark:text-slate-400 text-[11px] mt-0.5">{issue.message}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Field Inspection Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="font-bold text-base text-slate-900 dark:text-white">
          Inspected Fields & HTML Attributes
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-semibold">
                <th className="py-2.5 px-3">Field Name / ID</th>
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3">Label</th>
                <th className="py-2.5 px-3">Autocomplete</th>
                <th className="py-2.5 px-3">Constraints</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {report.fields.map((field) => (
                <tr key={field.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="py-3 px-3 font-mono font-medium text-slate-900 dark:text-slate-100">
                    {field.name || field.elementId}
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {field.inputType}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-600 dark:text-slate-400">
                    {field.label ? (
                      `"${field.label}"`
                    ) : (
                      <span className="text-amber-500 font-semibold">Missing Label</span>
                    )}
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-500">
                    {field.autocomplete || 'none'}
                  </td>
                  <td className="py-3 px-3 text-slate-500 text-[11px]">
                    {field.isRequired ? 'required ' : ''}
                    {field.pattern ? `pattern="${field.pattern}" ` : ''}
                    {field.maxLength ? `max=${field.maxLength} ` : ''}
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400">
                      {field.detectedType}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

