import React, { useState } from 'react';
import { scanDomForFields } from '@maplefill/form-detection';
import { FormInspectionReport, DetectedField, FieldDetectionType } from '@maplefill/shared';
import {
  Scan,
  Code,
  CheckCircle,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  Filter
} from 'lucide-react';

const SAMPLE_HTML_SNIPPET = `<form id="checkout-demo" class="space-y-4">
  <div class="field-row">
    <label for="usr_fname">First Name / Prénom</label>
    <input id="usr_fname" name="firstName" type="text" autocomplete="given-name" required placeholder="Emma" />
  </div>

  <div class="field-row">
    <label for="usr_lname">Last Name / Nom</label>
    <input id="usr_lname" name="lastName" type="text" autocomplete="family-name" required placeholder="Tremblay" />
  </div>

  <div class="field-row">
    <label for="usr_email">Email Address</label>
    <input id="usr_email" name="user_email" type="email" autocomplete="email" required placeholder="emma@example.com" />
  </div>

  <div class="field-row">
    <label for="usr_phone">Phone Number</label>
    <input id="usr_phone" name="phone_num" type="tel" autocomplete="tel" placeholder="(416) 555-0142" />
  </div>

  <div class="field-row">
    <label for="shipping_address">Address Line 1</label>
    <input id="shipping_address" name="address1" type="text" autocomplete="address-line1" required />
  </div>

  <div class="field-row">
    <label for="prov_select">Province</label>
    <select id="prov_select" name="province" autocomplete="address-level1">
      <option value="ON">Ontario</option>
      <option value="QC">Quebec</option>
      <option value="BC">British Columbia</option>
    </select>
  </div>

  <div class="field-row">
    <label for="post_code">Postal Code</label>
    <input id="post_code" name="postal_code" type="text" autocomplete="postal-code" required placeholder="M5V 2T6" />
  </div>
</form>`;

const ALL_FIELD_TYPES: FieldDetectionType[] = [
  'firstName',
  'lastName',
  'fullName',
  'email',
  'phone',
  'addressLine1',
  'addressLine2',
  'city',
  'province',
  'postalCode',
  'country',
  'username',
  'company',
  'jobTitle',
  'dateOfBirth',
  'password',
  'website',
  'comments',
  'terms',
];

export default function SmartFormScannerPage() {
  const [rawHtml, setRawHtml] = useState(SAMPLE_HTML_SNIPPET);
  const [report, setReport] = useState<FormInspectionReport | null>(() => {
    const div = document.createElement('div');
    div.innerHTML = SAMPLE_HTML_SNIPPET;
    return scanDomForFields(div);
  });

  const handleScan = () => {
    const div = document.createElement('div');
    div.innerHTML = rawHtml;
    const res = scanDomForFields(div);
    setReport(res);
  };

  const handleManualOverride = (fieldId: string, newType: FieldDetectionType) => {
    if (!report) return;
    setReport({
      ...report,
      fields: report.fields.map((f) =>
        f.id === fieldId ? { ...f, detectedType: newType, confidence: 100 } : f
      ),
    });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
          <span>Smart Form Scanner</span>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
            Heuristic Detection Engine
          </span>
        </h1>
        <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Paste any HTML form markup to evaluate field detection accuracy, confidence scores, and Canadian attribute matching.
        </p>
      </div>

      {/* Editor & Scanner Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Area */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <Code className="w-4 h-4 text-emerald-500" />
                Raw HTML Form Markup
              </label>
              <button
                onClick={() => setRawHtml(SAMPLE_HTML_SNIPPET)}
                className="text-xs text-emerald-600 hover:underline font-semibold"
              >
                Reset to Sample Form
              </button>
            </div>
            <textarea
              rows={16}
              value={rawHtml}
              onChange={(e) => setRawHtml(e.target.value)}
              className="w-full font-mono text-xs p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Paste HTML <form> here..."
            />
          </div>

          <button
            onClick={handleScan}
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 transition"
          >
            <Scan className="w-4 h-4" />
            <span>Scan & Detect Fields</span>
          </button>
        </div>

        {/* Scan Results */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Detection Analysis
            </h3>
            {report && (
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {report.totalFields} Fields Discovered
              </span>
            )}
          </div>

          {report ? (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3 text-center text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <div className="text-slate-400 text-[10px]">Total Inputs</div>
                  <div className="text-lg font-bold text-slate-900 dark:text-white">{report.totalFields}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <div className="text-slate-400 text-[10px]">Required</div>
                  <div className="text-lg font-bold text-amber-500">{report.requiredFields}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <div className="text-slate-400 text-[10px]">Avg Confidence</div>
                  <div className="text-lg font-bold text-emerald-500">
                    {report.totalFields > 0
                      ? Math.round(
                          report.fields.reduce((acc, f) => acc + f.confidence, 0) / report.totalFields
                        )
                      : 0}
                    %
                  </div>
                </div>
              </div>

              {/* Fields List */}
              <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                {report.fields.map((f) => (
                  <div
                    key={f.id}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-slate-900 dark:text-white">
                        {f.name || f.elementId}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400">
                        {f.confidence}% confidence
                      </span>
                    </div>

                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Tag: <code className="font-mono text-slate-700 dark:text-slate-300">{f.tagName}</code> | Type: <code className="font-mono text-slate-700 dark:text-slate-300">{f.inputType}</code> {f.isRequired ? '| Required' : ''}
                      {f.autocomplete && <span> | Autocomplete: <code className="font-mono text-emerald-600">{f.autocomplete}</code></span>}
                    </div>

                    <div className="flex items-center gap-2 pt-1 border-t border-slate-200/60 dark:border-slate-700/60">
                      <span className="text-[11px] text-slate-400 font-medium">Mapped Type:</span>
                      <select
                        value={f.detectedType}
                        onChange={(e) => handleManualOverride(f.id, e.target.value as FieldDetectionType)}
                        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 outline-none focus:ring-1 focus:ring-emerald-500"
                      >
                        {ALL_FIELD_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-16 text-slate-400 text-xs">
              Paste HTML form markup and click "Scan & Detect Fields" to view analysis.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

