/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Settings, 
  Map, 
  Layers, 
  Percent, 
  Plus, 
  CheckCircle2, 
  Tag
} from 'lucide-react';
import { Taxonomy } from '../types';

interface SystemAdminViewProps {
  taxonomy: Taxonomy;
  onAddTaxonomyItem: (key: keyof Taxonomy, value: any) => void;
}

export default function SystemAdminView({
  taxonomy,
  onAddTaxonomyItem
}: SystemAdminViewProps) {
  const [taxTab, setTaxTab] = useState<'taxonomies' | 'taxes'>('taxonomies');
  const [newValue, setNewValue] = useState('');
  const [targetKey, setTargetKey] = useState<keyof Taxonomy>('categories');

  // New Tax state
  const [taxName, setTaxName] = useState('');
  const [taxRate, setTaxRate] = useState(10);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newValue) return;
    onAddTaxonomyItem(targetKey, newValue);
    setNewValue('');
  };

  const handleTaxSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taxName) return;
    onAddTaxonomyItem('taxRates', { name: taxName, rate: taxRate / 100 });
    setTaxName('');
  };

  return (
    <div className="space-y-6">
      {/* Sub tabs */}
      <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold w-max">
        <button
          onClick={() => setTaxTab('taxonomies')}
          className={`px-4 py-2 rounded-lg transition ${taxTab === 'taxonomies' ? 'bg-white text-sky-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Global System Taxonomies
        </button>
        <button
          onClick={() => setTaxTab('taxes')}
          className={`px-4 py-2 rounded-lg transition ${taxTab === 'taxes' ? 'bg-white text-sky-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          GST & Tax Configurations
        </button>
      </div>

      {/* SYSTEM ADMIN SUBTAB: TAXONOMIES */}
      {taxTab === 'taxonomies' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          {/* Taxonomy management panel */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
            <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider">
              Configure Global Terminology
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Target Dictionary</label>
                <select
                  value={targetKey}
                  onChange={e => setTargetKey(e.target.value as any)}
                  className="w-full border border-slate-200 rounded-xl p-2"
                >
                  <option value="categories">Inventory Categories</option>
                  <option value="locations">Dispatch Suburbs/Locations</option>
                  <option value="states">Australian States</option>
                  <option value="uoms">Units of Measure (UOM)</option>
                  <option value="paymentTerms">Wholesaler Payment Terms</option>
                  <option value="statuses">Job Status Options</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Taxonomy Term</label>
                <input
                  type="text"
                  required
                  value={newValue}
                  onChange={e => setNewValue(e.target.value)}
                  placeholder="e.g. Brisbane East, COD, Net 60"
                  className="w-full border border-slate-200 rounded-xl p-2.5"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 px-4 rounded-xl flex items-center justify-center space-x-1 shadow-xs transition"
              >
                <Plus className="h-4 w-4" />
                <span>Register Taxonomy Term</span>
              </button>
            </form>
          </div>

          {/* Current terms grid */}
          <div className="md:col-span-2 bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
            <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">
              Registered Taxonomies & Lookups
            </h3>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-slate-400 text-[10px] uppercase font-mono mb-2">Registered Locations</h4>
                <div className="flex flex-wrap gap-1.5">
                  {taxonomy.locations.map((loc, i) => (
                    <span key={i} className="bg-sky-50 text-sky-800 text-[10px] font-semibold px-2 py-1 rounded-md border border-sky-100">
                      {loc}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-400 text-[10px] uppercase font-mono mb-2">Inventory Categories</h4>
                <div className="flex flex-wrap gap-1.5">
                  {taxonomy.categories.map((cat, i) => (
                    <span key={i} className="bg-teal-50 text-teal-800 text-[10px] font-semibold px-2 py-1 rounded-md border border-teal-100">
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-400 text-[10px] uppercase font-mono mb-2">Units of Measure (UOM)</h4>
                <div className="flex flex-wrap gap-1.5">
                  {taxonomy.uoms.map((uom, i) => (
                    <span key={i} className="bg-indigo-50 text-indigo-800 text-[10px] font-semibold px-2 py-1 rounded-md border border-indigo-100 font-mono">
                      {uom}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-400 text-[10px] uppercase font-mono mb-2">Payment Terms</h4>
                <div className="flex flex-wrap gap-1.5">
                  {taxonomy.paymentTerms.map((term, i) => (
                    <span key={i} className="bg-slate-100 text-slate-700 text-[10px] font-semibold px-2 py-1 rounded-md border border-slate-200">
                      {term}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SYSTEM ADMIN SUBTAB: TAX CONFIGURATIONS */}
      {taxTab === 'taxes' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          {/* Tax builder */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
            <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider">
              Register Corporate Tax Rate
            </h3>

            <form onSubmit={handleTaxSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Tax Authority Label</label>
                <input
                  type="text"
                  required
                  value={taxName}
                  onChange={e => setTaxName(e.target.value)}
                  placeholder="e.g. GST (10%)"
                  className="w-full border border-slate-200 rounded-xl p-2.5"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Multiplier Rate (%)</label>
                <input
                  type="number"
                  required
                  value={taxRate}
                  onChange={e => setTaxRate(Number(e.target.value))}
                  className="w-full border border-slate-200 rounded-xl p-2.5 font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 px-4 rounded-xl flex items-center justify-center space-x-1 shadow-xs transition"
              >
                <Plus className="h-4 w-4" />
                <span>Save Corporate Tax Config</span>
              </button>
            </form>
          </div>

          {/* Active tax rules */}
          <div className="md:col-span-2 bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
            <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">
              Active Audit Tax Multipliers
            </h3>

            <div className="space-y-3">
              {taxonomy.taxRates.map((tr, i) => (
                <div key={i} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-slate-900">{tr.name}</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">Calculated as direct invoice multiplier</p>
                  </div>
                  <span className="font-mono font-bold text-slate-800 bg-white border border-slate-200 rounded px-2.5 py-1 text-xs">
                    {(tr.rate * 100).toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
