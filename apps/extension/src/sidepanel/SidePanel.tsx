import React, { useState, useEffect } from 'react';
import { FormInspectionReport, FormTestCase } from '@maplefill/shared';
import { generateTestSuiteForFields } from '@maplefill/form-testing';
import { Scan, Play, CheckCircle2, XCircle, AlertTriangle, RefreshCw, FileText } from 'lucide-react';

export default function SidePanel() {
  const [report, setReport] = useState<FormInspectionReport | null>(null);
  const [testCases, setTestCases] = useState<FormTestCase[]>([]);
  const [activeTab, setActiveTab] = useState<'inspector' | 'tester'>('inspector');
  const [loading, setLoading] = useState(false);

  const scanCurrentTab = () => {
    setLoading(true);
    if (typeof chrome !== 'undefined' && chrome.tabs) {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]?.id) {
          chrome.tabs.sendMessage(tabs[0].id, { type: 'SCAN_PAGE' }, (response) => {
            setLoading(false);
            if (response?.success && response.report) {
              setReport(response.report);
              setTestCases(generateTestSuiteForFields(response.report.fields));
            }
          });
        }
      });
    } else {
      setLoading(false);
    }
  };

  useEffect(() => {
    scanCurrentTab();
  }, []);

  return (
    <div className="flex flex-col h-screen bg-slate-900 text-slate-100 p-4 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="text-xl">🍁</span>
          <div>
            <h2 className="font-bold text-sm text-white">MapleFill Developer Panel</h2>
            <p className="text-[10px] text-emerald-400">Live Form Inspector & Validator</p>
          </div>
        </div>
        <button
          onClick={scanCurrentTab}
          disabled={loading}
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
          title="Rescan active page"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800 my-3 text-xs">
        <button
          onClick={() => setActiveTab('inspector')}
          className={`pb-2 px-3 font-medium transition ${
            activeTab === 'inspector'
              ? 'text-emerald-400 border-b-2 border-emerald-400'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Form Inspector ({report?.totalFields || 0})
        </button>
        <button
          onClick={() => setActiveTab('tester')}
          className={`pb-2 px-3 font-medium transition ${
            activeTab === 'tester'
              ? 'text-emerald-400 border-b-2 border-emerald-400'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Validation Suite ({testCases.length})
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'inspector' ? (
        <div className="space-y-3">
          {report ? (
            <>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 rounded-lg bg-slate-800 border border-slate-700">
                  <div className="text-slate-400 text-[10px]">Total Fields</div>
                  <div className="text-base font-bold text-white">{report.totalFields}</div>
                </div>
                <div className="p-2 rounded-lg bg-slate-800 border border-slate-700">
                  <div className="text-slate-400 text-[10px]">Required</div>
                  <div className="text-base font-bold text-amber-400">{report.requiredFields}</div>
                </div>
                <div className="p-2 rounded-lg bg-slate-800 border border-slate-700">
                  <div className="text-slate-400 text-[10px]">Optional</div>
                  <div className="text-base font-bold text-slate-300">{report.optionalFields}</div>
                </div>
              </div>

              {/* Accessibility issues */}
              {report.accessibilityIssues.length > 0 && (
                <div className="p-2.5 rounded-lg bg-amber-950/40 border border-amber-800/80 text-xs space-y-1">
                  <div className="flex items-center gap-1.5 text-amber-400 font-semibold">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Accessibility Warnings ({report.accessibilityIssues.length})</span>
                  </div>
                  {report.accessibilityIssues.map((issue, idx) => (
                    <div key={idx} className="text-[11px] text-amber-200/90 pl-5">
                      • {issue.message}
                    </div>
                  ))}
                </div>
              )}

              {/* Field details */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-300">Detected Input Fields</div>
                {report.fields.map((f) => (
                  <div key={f.id} className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-emerald-400 font-medium">{f.name || f.id}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-700 text-slate-300">
                        {f.detectedType} • {f.confidence}%
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Tag: {f.tagName} | Type: {f.inputType} {f.isRequired ? '| Required' : ''}
                    </div>
                    {f.label && <div className="text-[11px] text-slate-300">Label: "{f.label}"</div>}
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-10 text-slate-400 text-xs">
              Click rescan to analyze forms on the active browser tab.
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-300 flex justify-between items-center">
            <span>Automated Test Scenarios</span>
            <span className="text-[10px] text-slate-400">{testCases.length} generated</span>
          </div>
          {testCases.map((tc) => (
            <div key={tc.id} className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700 text-xs space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-200">{tc.scenarioTitle}</span>
                <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-slate-700 text-slate-300">
                  {tc.scenarioType}
                </span>
              </div>
              <div className="text-[11px] text-slate-400 font-mono bg-slate-900/60 p-1 rounded truncate">
                Value: "{tc.inputValue}"
              </div>
              <div className="text-[10px] text-slate-400">Expects: {tc.expectedResult}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

