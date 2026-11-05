import React, { useState } from 'react';
import {
  generateCanadianAddress,
  addressesToCSV,
  addressesToJSON,
} from '@maplefill/generator';
import {
  PROVINCE_CODES,
  PROVINCES_AND_TERRITORIES,
  CITIES_BY_PROVINCE,
  isValidCanadianPostalCode,
} from '@maplefill/canadian-data';
import { CanadianAddress, CanadianProvinceCode } from '@maplefill/shared';
import { useMapleStore } from '../store/useMapleStore';
import {
  MapPin,
  Sparkles,
  Copy,
  Check,
  Download,
  Building,
  CheckCircle,
  FileSpreadsheet,
  FileCode,
  Info
} from 'lucide-react';

export default function CanadianAddressPage() {
  const { addClipboardItem, addToast } = useMapleStore();

  const [province, setProvince] = useState<CanadianProvinceCode | 'all'>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [includeApt, setIncludeApt] = useState<boolean>(true);
  const [batchCount, setBatchCount] = useState<number>(5);

  const [activeAddress, setActiveAddress] = useState<CanadianAddress>(() =>
    generateCanadianAddress()
  );
  const [addressList, setAddressList] = useState<CanadianAddress[]>([activeAddress]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Available cities for currently selected province
  const availableCities = province !== 'all' ? CITIES_BY_PROVINCE[province] || [] : [];

  const handleGenerate = () => {
    const list: CanadianAddress[] = [];
    for (let i = 0; i < batchCount; i++) {
      list.push(
        generateCanadianAddress({
          province,
          city: selectedCity !== 'all' ? selectedCity : undefined,
          includeApt,
        })
      );
    }
    setActiveAddress(list[0]);
    setAddressList(list);
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(label);
    addClipboardItem({
      type: 'address',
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
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <span>Canadian Address Generator</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
              13 Provinces & Territories
            </span>
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Generate authentic Canadian addresses with valid FSA postal codes, official province abbreviations, and local street formats.
          </p>
        </div>

        <button
          onClick={handleGenerate}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md shadow-emerald-600/20 transition"
        >
          <Sparkles className="w-4 h-4" />
          <span>Generate Addresses</span>
        </button>
      </div>

      {/* Control Panel */}
      <div className="p-4 lg:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Province */}
        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
            Province or Territory
          </label>
          <select
            value={province}
            onChange={(e) => {
              setProvince(e.target.value as any);
              setSelectedCity('all');
            }}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">Any Province (Random Canadian)</option>
            {PROVINCE_CODES.map((c) => (
              <option key={c} value={c}>
                {c} — {PROVINCES_AND_TERRITORIES[c].name}
              </option>
            ))}
          </select>
        </div>

        {/* City Filter */}
        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
            City Filter
          </label>
          <select
            value={selectedCity}
            disabled={province === 'all'}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
          >
            <option value="all">Any City in Province</option>
            {availableCities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        {/* Batch Count */}
        <div>
          <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 block">
            Record Count
          </label>
          <select
            value={batchCount}
            onChange={(e) => setBatchCount(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value={1}>1 Address</option>
            <option value={5}>5 Addresses</option>
            <option value={20}>20 Addresses</option>
            <option value={50}>50 Addresses</option>
            <option value={100}>100 Addresses</option>
          </select>
        </div>

        {/* Apartment Toggle */}
        <div className="flex items-center pt-6">
          <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={includeApt}
              onChange={(e) => setIncludeApt(e.target.checked)}
              className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
            />
            <span>Include Unit / Apt Numbers</span>
          </label>
        </div>
      </div>

      {/* Featured Single Address Card */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm relative overflow-hidden space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {activeAddress.addressLine1}
              </h2>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {activeAddress.city}, {activeAddress.provinceCode} {activeAddress.postalCode} • Canada
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleCopy(activeAddress.formattedAddress, 'Formatted Address')}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center gap-1.5 transition"
            >
              {copiedKey === 'Formatted Address' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>Copy Full Address</span>
            </button>
          </div>
        </div>

        {/* Address Breakdown */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80">
            <div className="text-slate-400 text-[10px] uppercase font-semibold">Street Number</div>
            <div className="font-mono text-slate-800 dark:text-slate-200 mt-0.5">{activeAddress.streetNumber}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80">
            <div className="text-slate-400 text-[10px] uppercase font-semibold">Street Name</div>
            <div className="text-slate-800 dark:text-slate-200 mt-0.5 truncate">{activeAddress.streetName} {activeAddress.streetType}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80">
            <div className="text-slate-400 text-[10px] uppercase font-semibold">Unit / Suite</div>
            <div className="text-slate-800 dark:text-slate-200 mt-0.5">{activeAddress.unitOrApt || '—'}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80">
            <div className="text-slate-400 text-[10px] uppercase font-semibold">City</div>
            <div className="text-slate-800 dark:text-slate-200 mt-0.5">{activeAddress.city}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80">
            <div className="text-slate-400 text-[10px] uppercase font-semibold">Province</div>
            <div className="text-slate-800 dark:text-slate-200 mt-0.5">{activeAddress.provinceCode}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80">
            <div className="text-slate-400 text-[10px] uppercase font-semibold">Postal Code</div>
            <div className="font-mono font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
              {activeAddress.postalCode}
            </div>
          </div>
        </div>

        {/* Validation Notes */}
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 flex items-start gap-2.5 text-xs text-emerald-900 dark:text-emerald-200">
          <Info className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-emerald-800 dark:text-emerald-300">Postal Code FSA Validation: </span>
            The postal code <code className="font-mono font-bold">{activeAddress.postalCode}</code> uses the prefix letter{' '}
            <code className="font-mono font-bold">{activeAddress.postalCode[0]}</code>, which is the designated Forward Sortation Area (FSA) for {activeAddress.province}. Excludes invalid characters (D, F, I, O, Q, U).
          </div>
        </div>
      </div>

      {/* Generated Address Batch List */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="font-bold text-base text-slate-900 dark:text-white">
            Address Batch ({addressList.length})
          </h3>

          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => downloadFile(addressesToJSON(addressList), `canadian-addresses-${addressList.length}.json`, 'application/json')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-semibold text-slate-700 dark:text-slate-200"
            >
              <FileCode className="w-3.5 h-3.5 text-blue-500" /> JSON
            </button>
            <button
              onClick={() => downloadFile(addressesToCSV(addressList), `canadian-addresses-${addressList.length}.csv`, 'text/csv')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-semibold text-slate-700 dark:text-slate-200"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-500" /> CSV
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-semibold">
                <th className="py-2.5 px-3">Address Line 1</th>
                <th className="py-2.5 px-3">Unit</th>
                <th className="py-2.5 px-3">City</th>
                <th className="py-2.5 px-3">Province</th>
                <th className="py-2.5 px-3">Postal Code</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {addressList.map((addr, idx) => (
                <tr
                  key={idx}
                  onClick={() => setActiveAddress(addr)}
                  className={`hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer transition ${
                    activeAddress === addr ? 'bg-emerald-50/50 dark:bg-emerald-950/20' : ''
                  }`}
                >
                  <td className="py-2.5 px-3 font-medium text-slate-800 dark:text-slate-200">{addr.addressLine1}</td>
                  <td className="py-2.5 px-3 text-slate-500">{addr.unitOrApt || '—'}</td>
                  <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300">{addr.city}</td>
                  <td className="py-2.5 px-3">
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      {addr.provinceCode}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 font-mono font-semibold text-emerald-600 dark:text-emerald-400">{addr.postalCode}</td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopy(addr.formattedAddress, `Address #${idx + 1}`);
                      }}
                      className="p-1 rounded text-slate-400 hover:text-emerald-600"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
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

