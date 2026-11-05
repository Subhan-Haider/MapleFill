import React, { useState, useRef } from 'react';
import { useMapleStore } from '../store/useMapleStore';
import { fillFormWithIdentity, setNativeValue } from '@maplefill/form-filling';
import { scanDomForFields } from '@maplefill/form-detection';
import { generateTestSuiteForFields, executeTestCaseOnElement } from '@maplefill/form-testing';
import { PROVINCE_CODES, PROVINCES_AND_TERRITORIES } from '@maplefill/canadian-data';
import { FormInspectionReport, FormTestCase } from '@maplefill/shared';
import {
  TestTube,
  Zap,
  Scan,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  AlertTriangle,
  Play,
  FileCode,
  Check
} from 'lucide-react';

export default function SandboxPage() {
  const { currentProfile, regenerateProfile, addToast } = useMapleStore();
  const formRef = useRef<HTMLFormElement>(null);

  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    province: 'ON',
    postalCode: '',
    country: 'Canada',
    dateOfBirth: '',
    company: '',
    comments: '',
    termsAgreed: false,
  });

  const [lastFillReport, setLastFillReport] = useState<string | null>(null);
  const [inspectionReport, setInspectionReport] = useState<FormInspectionReport | null>(null);
  const [testCases, setTestCases] = useState<FormTestCase[]>([]);
  const [activeModal, setActiveModal] = useState<'inspector' | 'tester' | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleAutoFill = () => {
    if (!formRef.current) return;

    // Execute form-filling engine directly on the DOM form
    const result = fillFormWithIdentity(formRef.current, currentProfile);

    // Sync React state from form elements
    const updated = {
      firstName: (formRef.current.elements.namedItem('firstName') as HTMLInputElement)?.value || currentProfile.firstName,
      lastName: (formRef.current.elements.namedItem('lastName') as HTMLInputElement)?.value || currentProfile.lastName,
      email: (formRef.current.elements.namedItem('email') as HTMLInputElement)?.value || currentProfile.email,
      phone: (formRef.current.elements.namedItem('phone') as HTMLInputElement)?.value || currentProfile.phoneFormatted,
      addressLine1: (formRef.current.elements.namedItem('addressLine1') as HTMLInputElement)?.value || currentProfile.address.addressLine1,
      addressLine2: (formRef.current.elements.namedItem('addressLine2') as HTMLInputElement)?.value || currentProfile.address.unitOrApt || '',
      city: (formRef.current.elements.namedItem('city') as HTMLInputElement)?.value || currentProfile.address.city,
      province: (formRef.current.elements.namedItem('province') as HTMLSelectElement)?.value || currentProfile.address.provinceCode,
      postalCode: (formRef.current.elements.namedItem('postalCode') as HTMLInputElement)?.value || currentProfile.address.postalCode,
      country: 'Canada',
      dateOfBirth: (formRef.current.elements.namedItem('dateOfBirth') as HTMLInputElement)?.value || currentProfile.dateOfBirth,
      company: (formRef.current.elements.namedItem('company') as HTMLInputElement)?.value || currentProfile.company,
      comments: (formRef.current.elements.namedItem('comments') as HTMLTextAreaElement)?.value || currentProfile.bio || '',
      termsAgreed: true,
    };

    setFormData(updated);
    setLastFillReport(`AutoFilled ${result.totalFilled} fields successfully!`);
    addToast({
      type: 'success',
      title: 'Form AutoFilled',
      description: `Mapped ${result.totalFilled} Canadian identity fields.`,
    });
  };

  const handleInspect = () => {
    if (!formRef.current) return;
    const report = scanDomForFields(formRef.current);
    setInspectionReport(report);
    setActiveModal('inspector');
  };

  const handleGenerateTestSuite = () => {
    if (!formRef.current) return;
    const report = scanDomForFields(formRef.current);
    const suite = generateTestSuiteForFields(report.fields);
    setTestCases(suite);
    setActiveModal('tester');
  };

  const handleRunAllTests = () => {
    if (!formRef.current) return;
    const updated = testCases.map((tc) => {
      const el = formRef.current?.elements.namedItem(tc.fieldName) as HTMLInputElement;
      if (el) {
        return executeTestCaseOnElement(el, tc);
      }
      return tc;
    });
    setTestCases(updated);
    addToast({
      type: 'info',
      title: 'Validation Suite Executed',
      description: `Evaluated ${updated.length} browser constraint scenarios.`,
    });
  };

  const handleResetForm = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      province: 'ON',
      postalCode: '',
      country: 'Canada',
      dateOfBirth: '',
      company: '',
      comments: '',
      termsAgreed: false,
    });
    setLastFillReport(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addToast({
      type: 'success',
      title: 'Form Submitted (Simulation)',
      description: `Submitted data for ${formData.firstName} ${formData.lastName}.`,
    });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <span>Developer Testing Sandbox</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
              Interactive Form
            </span>
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Test the Smart AutoFill engine, form inspection heuristics, and automated validation rules on a real-world Canadian checkout & registration form.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleAutoFill}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 transition"
          >
            <Zap className="w-4 h-4 fill-white" />
            <span>AutoFill Form</span>
          </button>
          <button
            onClick={handleInspect}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 text-slate-700 dark:text-slate-200 font-semibold text-xs transition"
          >
            <Scan className="w-4 h-4 text-emerald-500" />
            <span>Inspect Fields</span>
          </button>
          <button
            onClick={handleGenerateTestSuite}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 text-slate-700 dark:text-slate-200 font-semibold text-xs transition"
          >
            <TestTube className="w-4 h-4 text-purple-500" />
            <span>Test Suite</span>
          </button>
          <button
            onClick={handleResetForm}
            className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 transition"
            title="Reset Form"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* AutoFill notification banner if filled */}
      {lastFillReport && (
        <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>{lastFillReport} Form state synchronized with React synthetic events.</span>
          </div>
          <span className="font-mono text-[11px] text-emerald-400 font-bold">
            Persona: {currentProfile.fullName} ({currentProfile.address.provinceCode})
          </span>
        </div>
      )}

      {/* Target Canadian Form */}
      <div className="p-6 lg:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Canadian Customer Registration & Checkout Form
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Standard Canadian web form with HTML5 constraints, autocomplete tokens, and provincial dropdowns.
            </p>
          </div>

          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Personal Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <div>
                <label htmlFor="firstName" className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  First Name <span className="text-rose-500">*</span>
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  required
                  autoComplete="given-name"
                  placeholder="e.g. Élise"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label htmlFor="lastName" className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Last Name <span className="text-rose-500">*</span>
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  required
                  autoComplete="family-name"
                  placeholder="e.g. Tremblay"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label htmlFor="dateOfBirth" className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Date of Birth
                </label>
                <input
                  id="dateOfBirth"
                  name="dateOfBirth"
                  type="date"
                  autoComplete="bday"
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label htmlFor="email" className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label htmlFor="phone" className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Telephone <span className="text-rose-500">*</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="(416) 555-0142"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label htmlFor="company" className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Organization / Company
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="e.g. Maple Leaf Tech"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Canadian Shipping & Address */}
          <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Canadian Address</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="sm:col-span-2">
                <label htmlFor="addressLine1" className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Street Address Line 1 <span className="text-rose-500">*</span>
                </label>
                <input
                  id="addressLine1"
                  name="addressLine1"
                  type="text"
                  required
                  autoComplete="address-line1"
                  placeholder="1234 Maple Avenue"
                  value={formData.addressLine1}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="addressLine2" className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Apartment, Suite, Unit
                </label>
                <input
                  id="addressLine2"
                  name="addressLine2"
                  type="text"
                  autoComplete="address-line2"
                  placeholder="Suite 300 (Optional)"
                  value={formData.addressLine2}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label htmlFor="city" className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  City <span className="text-rose-500">*</span>
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  required
                  autoComplete="address-level2"
                  placeholder="Toronto"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label htmlFor="province" className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Province / Territory <span className="text-rose-500">*</span>
                </label>
                <select
                  id="province"
                  name="province"
                  required
                  autoComplete="address-level1"
                  value={formData.province}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {PROVINCE_CODES.map((c) => (
                    <option key={c} value={c}>
                      {c} — {PROVINCES_AND_TERRITORIES[c].name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="postalCode" className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Postal Code <span className="text-rose-500">*</span>
                </label>
                <input
                  id="postalCode"
                  name="postalCode"
                  type="text"
                  required
                  autoComplete="postal-code"
                  placeholder="M5V 2T6"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label htmlFor="country" className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Country
                </label>
                <input
                  id="country"
                  name="country"
                  type="text"
                  readOnly
                  autoComplete="country-name"
                  value="Canada"
                  className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-xs text-slate-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Feedback & Terms */}
          <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div>
              <label htmlFor="comments" className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Order Notes / Comments
              </label>
              <textarea
                id="comments"
                name="comments"
                rows={2}
                placeholder="Special delivery instructions..."
                value={formData.comments}
                onChange={handleInputChange}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                id="termsAgreed"
                name="termsAgreed"
                type="checkbox"
                required
                checked={formData.termsAgreed}
                onChange={handleInputChange}
                className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
              />
              <label htmlFor="termsAgreed" className="text-slate-700 dark:text-slate-300 font-medium">
                I agree to the Canadian terms of service and simulated privacy consent.
              </label>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-semibold text-xs shadow-md transition"
            >
              Submit Test Form
            </button>
          </div>
        </form>
      </div>

      {/* Modal: Form Inspector Output */}
      {activeModal === 'inspector' && inspectionReport && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  Form Inspection Report
                </h3>
                <p className="text-xs text-slate-500">
                  Detected {inspectionReport.totalFields} input fields across {inspectionReport.totalForms} form.
                </p>
              </div>
              <button
                onClick={() => setActiveModal(null)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-4 text-xs">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <div className="text-slate-400 text-[10px]">Total Fields</div>
                  <div className="font-bold text-lg text-slate-900 dark:text-white">{inspectionReport.totalFields}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <div className="text-slate-400 text-[10px]">Required</div>
                  <div className="font-bold text-lg text-amber-500">{inspectionReport.requiredFields}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <div className="text-slate-400 text-[10px]">Optional</div>
                  <div className="font-bold text-lg text-slate-400">{inspectionReport.optionalFields}</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-bold text-slate-700 dark:text-slate-300">Detected Field Mapping:</div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden">
                  {inspectionReport.fields.map((f) => (
                    <div key={f.id} className="p-3 flex items-center justify-between bg-white dark:bg-slate-900">
                      <div>
                        <div className="font-mono font-semibold text-slate-900 dark:text-white">{f.name || f.id}</div>
                        <div className="text-[11px] text-slate-400">
                          {f.label ? `Label: "${f.label}"` : 'No explicit label'} • AutoComplete: {f.autocomplete || 'none'}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400">
                          {f.detectedType} ({f.confidence}%)
                        </span>
                        {f.isRequired && <span className="ml-1 text-[10px] text-rose-500 font-bold">*req</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Close Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Validation Test Suite Matrix */}
      {activeModal === 'tester' && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-4xl w-full max-h-[85vh] flex flex-col border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <TestTube className="w-4 h-4 text-purple-500" />
                  <span>Automated Form Validation Test Matrix</span>
                </h3>
                <p className="text-xs text-slate-500">
                  {testCases.length} generated boundary, format, and edge cases.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleRunAllTests}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Execute All Tests</span>
                </button>
                <button
                  onClick={() => setActiveModal(null)}
                  className="text-slate-400 hover:text-slate-600 p-1"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-5 overflow-y-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-semibold">
                    <th className="py-2 px-3">Field</th>
                    <th className="py-2 px-3">Scenario</th>
                    <th className="py-2 px-3">Test Value</th>
                    <th className="py-2 px-3">Expected Result</th>
                    <th className="py-2 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                  {testCases.map((tc) => (
                    <tr key={tc.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="py-2.5 px-3 font-mono font-medium text-slate-800 dark:text-slate-200">{tc.fieldName}</td>
                      <td className="py-2.5 px-3 text-slate-600 dark:text-slate-400">{tc.scenarioTitle}</td>
                      <td className="py-2.5 px-3 font-mono text-[11px] text-slate-500 max-w-xs truncate">
                        "{tc.inputValue}"
                      </td>
                      <td className="py-2.5 px-3 text-slate-500 text-[11px]">{tc.expectedResult}</td>
                      <td className="py-2.5 px-3">
                        {tc.status === 'passed' && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 flex items-center gap-1 w-max">
                            <CheckCircle2 className="w-3 h-3" /> Passed
                          </span>
                        )}
                        {tc.status === 'failed' && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700 flex items-center gap-1 w-max">
                            <XCircle className="w-3 h-3" /> Failed
                          </span>
                        )}
                        {tc.status === 'not_tested' && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-400">
                            Not Tested
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Close Matrix
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

