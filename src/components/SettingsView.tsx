/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Settings, 
  Mail, 
  FileText, 
  Printer, 
  Check, 
  RefreshCw, 
  FileCode,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { RBACRole } from '../types';

interface SettingsViewProps {
  templateEngines: { id: string; name: string; channel: string; subject: string; body: string }[];
  onSaveTemplate: (id: string, subject: string, body: string) => void;
}

export default function SettingsView({
  templateEngines,
  onSaveTemplate
}: SettingsViewProps) {
  const [settingsSubTab, setSettingsSubTab] = useState<'rbac' | 'templates' | 'docs'>('rbac');
  const [selectedRole, setSelectedRole] = useState<'dispatcher' | 'finance' | 'admin'>('dispatcher');

  // RBAC Roles structure
  const rbacRoles: Record<'dispatcher' | 'finance' | 'admin', RBACRole> = {
    dispatcher: {
      name: 'Service Field Dispatcher',
      permissions: {
        dashboard: true,
        crm: true,
        operations: true,
        resources: true,
        finance: false,
        reports: true,
        support: true,
        marketing: false,
        settings: false,
        sysadmin: false
      }
    },
    finance: {
      name: 'Finance Specialist',
      permissions: {
        dashboard: true,
        crm: false,
        operations: false,
        resources: false,
        finance: true,
        reports: true,
        support: false,
        marketing: false,
        settings: true,
        sysadmin: false
      }
    },
    admin: {
      name: 'General System Admin',
      permissions: {
        dashboard: true,
        crm: true,
        operations: true,
        resources: true,
        finance: true,
        reports: true,
        support: true,
        marketing: true,
        settings: true,
        sysadmin: true
      }
    }
  };

  const [activeTempId, setActiveTempId] = useState(templateEngines[0]?.id || '');
  const activeTemp = templateEngines.find(t => t.id === activeTempId) || templateEngines[0];

  const [tempSubject, setTempSubject] = useState(activeTemp?.subject || '');
  const [tempBody, setTempBody] = useState(activeTemp?.body || '');

  // Keep track of edited values when template changes
  React.useEffect(() => {
    if (activeTemp) {
      setTempSubject(activeTemp.subject);
      setTempBody(activeTemp.body);
    }
  }, [activeTempId]);

  // Document layout selected preset
  const [docPreset, setDocPreset] = useState<'invoice' | 'quote' | 'service'>('invoice');

  return (
    <div className="space-y-6">
      {/* Sub tabs */}
      <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold w-max">
        <button
          onClick={() => setSettingsSubTab('rbac')}
          className={`px-4 py-2 rounded-lg transition ${settingsSubTab === 'rbac' ? 'bg-white text-sky-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Granular RBAC Security
        </button>
        <button
          onClick={() => setSettingsSubTab('templates')}
          className={`px-4 py-2 rounded-lg transition ${settingsSubTab === 'templates' ? 'bg-white text-sky-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Notification Templates
        </button>
        <button
          onClick={() => setSettingsSubTab('docs')}
          className={`px-4 py-2 rounded-lg transition ${settingsSubTab === 'docs' ? 'bg-white text-sky-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Invoice & PDF Layouts
        </button>
      </div>

      {/* SETTINGS SUBTAB: RBAC ROLES */}
      {settingsSubTab === 'rbac' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          {/* Role selector */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-3">
            <h3 className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider">
              Authority Profiles
            </h3>
            <div className="space-y-2">
              {(['dispatcher', 'finance', 'admin'] as const).map(roleKey => (
                <div
                  key={roleKey}
                  onClick={() => setSelectedRole(roleKey)}
                  className={`p-3 rounded-xl border cursor-pointer transition flex items-center justify-between ${
                    selectedRole === roleKey 
                      ? 'border-sky-500 bg-sky-50/20 font-semibold text-sky-950' 
                      : 'border-slate-100 hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <span>{rbacRoles[roleKey].name}</span>
                  <Lock className="h-3.5 w-3.5 text-slate-400" />
                </div>
              ))}
            </div>
          </div>

          {/* Permissions Matrix */}
          <div className="md:col-span-2 bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
            <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">
              Secured Module Access Rules for {rbacRoles[selectedRole].name}
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {Object.entries(rbacRoles[selectedRole].permissions).map(([moduleName, permitted]) => (
                <div key={moduleName} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="capitalize font-bold text-slate-700">{moduleName} Module</span>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                    permitted ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }`}>
                    {permitted ? 'PERMITTED' : 'DENIED'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SETTINGS SUBTAB: TEMPLATE ENGINE */}
      {settingsSubTab === 'templates' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          {/* Templates list */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-3">
            <h3 className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider mb-2">
              Outbox Trigger Events
            </h3>
            <div className="space-y-2">
              {templateEngines.map((temp) => (
                <div
                  key={temp.id}
                  onClick={() => setActiveTempId(temp.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition ${
                    activeTempId === temp.id 
                      ? 'border-sky-500 bg-sky-50/20 font-semibold' 
                      : 'border-slate-100 hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold font-mono text-[9px]">{temp.channel}</span>
                    <span className="text-[10px] text-slate-400">ID: {temp.id}</span>
                  </div>
                  <h4 className="font-bold text-slate-900 mt-1">{temp.name}</h4>
                </div>
              ))}
            </div>
          </div>

          {/* Template Editor */}
          <div className="md:col-span-2 bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2 flex items-center space-x-1.5">
              <FileCode className="h-4.5 w-4.5 text-sky-500" />
              <span>Event Markup Template Compiler</span>
            </h3>

            {activeTemp ? (
              <div className="space-y-4">
                {activeTemp.channel === 'Email' && (
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Subject Header</label>
                    <input
                      type="text"
                      value={tempSubject}
                      onChange={e => setTempSubject(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl p-2.5 font-sans"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Payload Body Markup</label>
                  <textarea
                    value={tempBody}
                    onChange={e => setTempBody(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-3 font-mono leading-relaxed"
                    rows={6}
                  />
                  <span className="text-[10px] text-slate-400 mt-1 block">
                    Supported Tokens: <code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-rose-600">{"{customer_name}"}</code>, <code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-rose-600">{"{scheduled_date}"}</code>, <code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-rose-600">{"{invoice_no}"}</code>
                  </span>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => {
                      onSaveTemplate(activeTemp.id, tempSubject, tempBody);
                      alert('Notification Event Template compiled and locked successfully!');
                    }}
                    className="bg-sky-600 hover:bg-sky-700 text-white font-bold px-5 py-2 rounded-xl text-xs flex items-center space-x-1 transition"
                  >
                    <Check className="h-4 w-4" />
                    <span>Compile & Save Markup</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-10 text-slate-400">Select template event</div>
            )}
          </div>
        </div>
      )}

      {/* SETTINGS SUBTAB: INVOICE LAYOUTS */}
      {settingsSubTab === 'docs' && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-xs">
          {/* Preset Selectors */}
          <div className="md:col-span-1 bg-white rounded-2xl border border-slate-100 p-6 space-y-3">
            <h3 className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider">
              Document Presets
            </h3>
            <div className="space-y-2">
              <button
                onClick={() => setDocPreset('invoice')}
                className={`w-full text-left p-3 rounded-xl border transition flex items-center space-x-2 font-medium ${
                  docPreset === 'invoice' ? 'border-sky-500 bg-sky-50/20 text-sky-950 font-semibold' : 'border-slate-100 hover:bg-slate-50'
                }`}
              >
                <Printer className="h-4 w-4 shrink-0 text-sky-500" />
                <span>Invoice PDF Layout</span>
              </button>
              <button
                onClick={() => setDocPreset('quote')}
                className={`w-full text-left p-3 rounded-xl border transition flex items-center space-x-2 font-medium ${
                  docPreset === 'quote' ? 'border-sky-500 bg-sky-50/20 text-sky-950 font-semibold' : 'border-slate-100 hover:bg-slate-50'
                }`}
              >
                <FileText className="h-4 w-4 shrink-0 text-indigo-500" />
                <span>Quote Layout Preset</span>
              </button>
              <button
                onClick={() => setDocPreset('service')}
                className={`w-full text-left p-3 rounded-xl border transition flex items-center space-x-2 font-medium ${
                  docPreset === 'service' ? 'border-sky-500 bg-sky-50/20 text-sky-950 font-semibold' : 'border-slate-100 hover:bg-slate-50'
                }`}
              >
                <Printer className="h-4 w-4 shrink-0 text-teal-500" />
                <span>Service Report Layout</span>
              </button>
            </div>
          </div>

          {/* Interactive Layout Preview */}
          <div className="md:col-span-3 bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
            <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">
              Corporate Print Layout preview ({docPreset.toUpperCase()} layout)
            </h3>

            {/* Simulated Printed Document */}
            <div className="border border-slate-200 shadow-md rounded-xl p-8 max-w-xl mx-auto bg-white font-sans text-slate-800 scale-[0.98] origin-top">
              {/* Header */}
              <div className="flex justify-between border-b-2 border-slate-100 pb-6">
                <div>
                  <h4 className="font-extrabold text-base tracking-tight text-slate-900">HYDROFLOW AUSTRALIA</h4>
                  <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                    ABN: 44 102 334 556<br />
                    14 Coronation Drive, Milton QLD 4064<br />
                    support@hydroflow.com.au
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-mono text-lg font-extrabold text-slate-900 uppercase block">
                    {docPreset === 'invoice' ? 'TAX INVOICE' : docPreset === 'quote' ? 'SERVICE QUOTE' : 'SERVICE REPORT'}
                  </span>
                  <p className="text-[10px] text-slate-400 mt-1">
                    No: <strong>{docPreset === 'invoice' ? 'INV-260715-1' : docPreset === 'quote' ? 'QTE-2026-02' : 'SRV-260715-A'}</strong><br />
                    Date: 15 Jul 2026
                  </p>
                </div>
              </div>

              {/* Bill To */}
              <div className="my-6 text-[10px]">
                <span className="font-bold text-slate-400 block uppercase tracking-wider mb-1">CLIENT PROFILE</span>
                <span className="font-bold text-slate-900 text-xs">Sarah Jenkins</span>
                <p className="text-slate-500 mt-0.5">14 Alverstone Street, Toowong QLD 4066</p>
              </div>

              {/* Line Items */}
              <div className="border-t border-b border-slate-200 py-4 text-[10px]">
                <div className="grid grid-cols-12 font-bold font-mono text-slate-400 uppercase pb-2">
                  <div className="col-span-8">Description</div>
                  <div className="col-span-2 text-center">Qty</div>
                  <div className="col-span-2 text-right">Total</div>
                </div>
                
                <div className="divide-y divide-slate-100">
                  <div className="grid grid-cols-12 py-2">
                    <div className="col-span-8 font-semibold text-slate-900">OXY RICH RO Reverse Osmosis Filtration System</div>
                    <div className="col-span-2 text-center font-mono">1</div>
                    <div className="col-span-2 text-right font-mono font-bold">$890.00</div>
                  </div>
                  <div className="grid grid-cols-12 py-2">
                    <div className="col-span-8 font-semibold text-slate-900">Custom 10" Carbon Pre-filter blocks</div>
                    <div className="col-span-2 text-center font-mono">2</div>
                    <div className="col-span-2 text-right font-mono font-bold">$79.00</div>
                  </div>
                </div>
              </div>

              {/* Total Summary */}
              <div className="mt-4 flex justify-end text-[10px]">
                <div className="w-48 space-y-1.5 font-mono">
                  <div className="flex justify-between text-slate-400">
                    <span>Subtotal:</span>
                    <span>$969.00</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>GST (10%):</span>
                    <span>$96.90</span>
                  </div>
                  <div className="flex justify-between text-slate-900 font-extrabold border-t border-slate-100 pt-1.5 text-xs">
                    <span>Total Amount:</span>
                    <span>$1,065.90</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
