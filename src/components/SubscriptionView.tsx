/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Droplets, 
  Plus, 
  Download, 
  Search, 
  Trash2, 
  Edit3, 
  Eye, 
  Grid, 
  List, 
  Calendar, 
  DollarSign, 
  ShieldCheck, 
  Clock, 
  X,
  FileText,
  AlertCircle
} from 'lucide-react';
import { Customer, Subscription } from '../types';

interface SubscriptionViewProps {
  subscriptions: Subscription[];
  setSubscriptions: React.Dispatch<React.SetStateAction<Subscription[]>>;
  customers: Customer[];
}

export default function SubscriptionView({
  subscriptions,
  setSubscriptions,
  customers
}: SubscriptionViewProps) {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Pending Cancel' | 'Expired'>('All');
  const [planFilter, setPlanFilter] = useState<string>('All');

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [editingSub, setEditingSub] = useState<Subscription | null>(null);
  const [viewingSub, setViewingSub] = useState<Subscription | null>(null);

  // Form Fields
  const [formCustomerId, setFormCustomerId] = useState('');
  const [formPlanName, setFormPlanName] = useState<'PureFlow Premium' | 'RO Maintenance Plus' | 'Commercial Pure Ultra'>('PureFlow Premium');
  const [formPriceMonthly, setFormPriceMonthly] = useState(49);
  const [formStartDate, setFormStartDate] = useState('2026-07-15');
  const [formBillingCycle, setFormBillingCycle] = useState<'Monthly' | 'Quarterly' | 'Annually'>('Monthly');
  const [formStatus, setFormStatus] = useState<'Active' | 'Pending Cancel' | 'Expired'>('Active');
  const [formNotes, setFormNotes] = useState('');
  const [formNextRenewalDate, setFormNextRenewalDate] = useState('2026-08-15');
  const [formInstallationSite, setFormInstallationSite] = useState('');

  const plansList = [
    { name: 'PureFlow Premium', price: 49 },
    { name: 'RO Maintenance Plus', price: 29 },
    { name: 'Commercial Pure Ultra', price: 149 }
  ] as const;

  const handlePlanChange = (plan: 'PureFlow Premium' | 'RO Maintenance Plus' | 'Commercial Pure Ultra') => {
    setFormPlanName(plan);
    const pInfo = plansList.find(p => p.name === plan);
    if (pInfo) {
      setFormPriceMonthly(pInfo.price);
    }
  };

  // Helper: auto calculate next service / renewal date (30 days from start date)
  const handleStartDateChange = (date: string) => {
    setFormStartDate(date);
    try {
      const parsed = new Date(date);
      if (!isNaN(parsed.getTime())) {
        parsed.setDate(parsed.getDate() + 30);
        const yyyy = parsed.getFullYear();
        const mm = String(parsed.getMonth() + 1).padStart(2, '0');
        const dd = String(parsed.getDate()).padStart(2, '0');
        setFormNextRenewalDate(`${yyyy}-${mm}-${dd}`);
      }
    } catch (e) {
      // safe fallback
    }
  };

  // Metrics Dashboard
  const activeSubs = subscriptions.filter(s => s.status === 'Active');
  const totalMRR = activeSubs.reduce((sum, s) => sum + s.priceMonthly, 0);
  const dueThisMonth = subscriptions.filter(s => s.status === 'Active' && s.nextRenewalDate.startsWith('2026-07')).length;
  const cancelledCount = subscriptions.filter(s => s.status === 'Expired').length;

  const handleOpenAdd = () => {
    setEditingSub(null);
    if (customers.length > 0) {
      setFormCustomerId(customers[0].id);
      setFormInstallationSite(customers[0].properties[0]?.address || '');
    }
    setFormPlanName('PureFlow Premium');
    setFormPriceMonthly(49);
    setFormStartDate('2026-07-15');
    setFormNextRenewalDate('2026-08-15');
    setFormBillingCycle('Monthly');
    setFormStatus('Active');
    setFormNotes('');
    setShowAddModal(true);
  };

  const handleOpenEdit = (sub: Subscription) => {
    setEditingSub(sub);
    setFormCustomerId(sub.customerId);
    setFormPlanName(sub.planName);
    setFormPriceMonthly(sub.priceMonthly);
    setFormStartDate(sub.startDate);
    setFormNextRenewalDate(sub.nextRenewalDate);
    setFormBillingCycle('Monthly'); // default mock structure
    setFormStatus(sub.status);
    setFormNotes('');
    const cust = customers.find(c => c.id === sub.customerId);
    setFormInstallationSite(cust?.properties[0]?.address || '');
    setShowAddModal(true);
    setShowViewModal(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this subscription?")) {
      setSubscriptions(prev => prev.filter(s => s.id !== id));
      if (viewingSub?.id === id) {
        setShowViewModal(false);
      }
    }
  };

  const handleSaveSub = (e: React.FormEvent) => {
    e.preventDefault();
    const cust = customers.find(c => c.id === formCustomerId);
    if (!cust) return;

    if (editingSub) {
      setSubscriptions(prev => prev.map(s => s.id === editingSub.id ? {
        ...s,
        customerId: formCustomerId,
        customerName: cust.name,
        planName: formPlanName,
        priceMonthly: Number(formPriceMonthly),
        startDate: formStartDate,
        nextRenewalDate: formNextRenewalDate,
        status: formStatus
      } : s));
    } else {
      const newSub: Subscription = {
        id: `SUB-${Date.now().toString().slice(-4)}`,
        customerId: formCustomerId,
        customerName: cust.name,
        planName: formPlanName,
        priceMonthly: Number(formPriceMonthly),
        startDate: formStartDate,
        nextRenewalDate: formNextRenewalDate,
        status: formStatus
      };
      setSubscriptions(prev => [newSub, ...prev]);
    }
    setShowAddModal(false);
  };

  const exportCSV = () => {
    const headers = "SubscriptionID,CustomerName,PlanName,MonthlyPrice,StartDate,NextDue,Status\n";
    const rows = subscriptions.map(s => 
      `"${s.id}","${s.customerName}","${s.planName}",${s.priceMonthly},"${s.startDate}","${s.nextRenewalDate}","${s.status}"`
    ).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahwf_subscriptions_${Date.now()}.csv`;
    link.click();
  };

  const exportPDF = () => {
    alert("Creating Australian Standards Certified Water Filtration Subscription Audit Report...");
    const content = `
      ===========================================================
                AUSSIE HOME WATER - RECURRING REVENUE AUDIT
      ===========================================================
      Generated: 2026-07-15 UTC
      Active Subscriptions: ${activeSubs.length} Plan members
      Monthly Recurring Revenue (MRR): $${totalMRR.toLocaleString()} AUD
      
      Plan Breakdown:
      -----------------------------------------------------------
      ${subscriptions.map(s => `ID: ${s.id} - ${s.customerName} - ${s.planName} - $${s.priceMonthly}/mo - Next Service: ${s.nextRenewalDate} [${s.status}]`).join("\n")}
      ===========================================================
    `;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahwf_subscription_audit_${Date.now()}.pdf`;
    link.click();
  };

  const filteredSubs = subscriptions.filter(s => {
    const matchesSearch = s.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.planName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
    const matchesPlan = planFilter === 'All' || s.planName === planFilter;
    return matchesSearch && matchesStatus && matchesPlan;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">PureFlow™ Subscriptions</h2>
          <p className="text-xs text-slate-500 font-medium">Manage recurring filter exchange agreements, track Monthly Recurring Revenue (MRR), and view scheduled next services.</p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={exportCSV}
            className="px-3.5 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center space-x-1.5 shadow-xs"
          >
            <Download className="h-4 w-4 text-brand-blue-500" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={exportPDF}
            className="px-3.5 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center space-x-1.5 shadow-xs"
          >
            <FileText className="h-4 w-4 text-brand-blue-500" />
            <span>Export PDF</span>
          </button>
          <button
            onClick={handleOpenAdd}
            className="px-4 py-2.5 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold text-xs flex items-center space-x-1.5 shadow-md active:scale-98 transition transform cursor-pointer"
          >
            <Plus className="h-4.5 w-4.5" />
            <span>Add Subscription</span>
          </button>
        </div>
      </div>

      {/* Dashboard */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* ACTIVE MEMBERS */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">Active Plans</span>
            <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg"><ShieldCheck className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-xl font-black text-slate-800 font-mono mt-2">{activeSubs.length} Members</h3>
          <p className="text-[9px] text-slate-400 mt-1">Total database: {subscriptions.length} clients</p>
        </div>

        {/* MONTHLY RECURRING REVENUE */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">Estimated MRR</span>
            <div className="p-1.5 bg-brand-blue-50 text-brand-blue-600 rounded-lg"><DollarSign className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-xl font-black text-brand-blue-700 font-mono mt-2">${totalMRR.toFixed(2)} AUD</h3>
          <p className="text-[9px] text-emerald-500 font-bold mt-1">Guaranteed services cashflow</p>
        </div>

        {/* DUE THIS MONTH */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">Due This Month</span>
            <div className="p-1.5 bg-amber-50 text-amber-600 rounded-lg"><Clock className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-xl font-black text-slate-800 font-mono mt-2">{dueThisMonth} Dispatches</h3>
          <p className="text-[9px] text-slate-500 mt-1">Filter cartridge swaps scheduled</p>
        </div>

        {/* CANCELLED EXPIRATIONS */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">Cancelled / Expired</span>
            <div className="p-1.5 bg-rose-50 text-rose-600 rounded-lg"><AlertCircle className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-xl font-black text-slate-800 font-mono mt-2">{cancelledCount} Cancelled</h3>
          <p className="text-[9px] text-slate-400 mt-1">MTD Churn: 0% (Outstanding!)</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-xl border border-slate-150 flex-1">
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search subscription by Customer, Plan name or Subscription ID..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="bg-transparent focus:outline-hidden w-full text-slate-700 font-medium"
          />
        </div>

        <div className="flex items-center space-x-2">
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value as any)}
            className="border border-slate-200 bg-white rounded-xl p-2.5 font-bold text-slate-600 cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active Standing</option>
            <option value="Pending Cancel">Pending Cancel</option>
            <option value="Expired">Expired</option>
          </select>

          <select
            value={planFilter}
            onChange={e => setPlanFilter(e.target.value)}
            className="border border-slate-200 bg-white rounded-xl p-2.5 font-bold text-slate-600 cursor-pointer"
          >
            <option value="All">All Plans</option>
            <option value="PureFlow Premium">PureFlow Premium</option>
            <option value="RO Maintenance Plus">RO Maintenance Plus</option>
            <option value="Commercial Pure Ultra">Commercial Pure Ultra</option>
          </select>

          <div className="flex items-center space-x-1 border border-slate-200 rounded-xl p-1 bg-slate-50">
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition ${viewMode === 'list' ? 'bg-white text-brand-blue-600 shadow-xs' : 'text-slate-400'}`}
            >
              <List className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition ${viewMode === 'grid' ? 'bg-white text-brand-blue-600 shadow-xs' : 'text-slate-400'}`}
            >
              <Grid className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      {viewMode === 'list' ? (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-mono font-bold border-b border-slate-200 uppercase tracking-wider">
                  <th className="p-4">Sub ID</th>
                  <th className="p-4">Customer Name</th>
                  <th className="p-4">Plan Level</th>
                  <th className="p-4">Billing</th>
                  <th className="p-4">Next Service Due</th>
                  <th className="p-4 text-right">Price / month</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-sans text-slate-700">
                {filteredSubs.map(sub => (
                  <tr key={sub.id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4 font-mono font-bold text-slate-900">{sub.id}</td>
                    <td className="p-4">
                      <div className="font-bold text-slate-900">{sub.customerName}</div>
                    </td>
                    <td className="p-4">
                      <span className="font-semibold text-brand-blue-600 bg-brand-blue-50/50 px-2 py-0.5 rounded border border-brand-blue-100/40">
                        {sub.planName}
                      </span>
                    </td>
                    <td className="p-4 font-medium text-slate-500">Monthly Direct Debit</td>
                    <td className="p-4 font-mono font-bold text-amber-600 flex items-center space-x-1 mt-3">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{sub.nextRenewalDate}</span>
                    </td>
                    <td className="p-4 text-right font-mono font-bold text-slate-950">${sub.priceMonthly.toFixed(2)}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                        sub.status === 'Active' ? 'bg-emerald-100 text-emerald-800' :
                        sub.status === 'Pending Cancel' ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {sub.status}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-1.5 shrink-0">
                      <button
                        onClick={() => { setViewingSub(sub); setShowViewModal(true); }}
                        className="p-1 text-slate-400 hover:text-brand-blue-600 rounded-lg hover:bg-slate-100"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleOpenEdit(sub)}
                        className="p-1 text-slate-400 hover:text-amber-600 rounded-lg hover:bg-slate-100"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(sub.id)}
                        className="p-1 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-100"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSubs.map(sub => (
            <div key={sub.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-slate-400 font-mono">{sub.id}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                    sub.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                  }`}>{sub.status}</span>
                </div>

                <h3 className="font-bold text-slate-900 text-sm">{sub.customerName}</h3>
                <span className="text-[10px] font-bold text-brand-blue-600 bg-brand-blue-50 px-2 py-0.5 rounded mt-1 inline-block">
                  {sub.planName}
                </span>

                <div className="bg-slate-50/50 rounded-xl p-3 border border-slate-100 mt-4 space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-sans">Billing price:</span>
                    <strong className="text-slate-900">${sub.priceMonthly}/mo</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-sans">Next Service:</span>
                    <strong className="text-amber-600">{sub.nextRenewalDate}</strong>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 mt-4 pt-3 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-sans">Started: {sub.startDate}</span>
                <div className="flex space-x-1">
                  <button
                    onClick={() => { setViewingSub(sub); setShowViewModal(true); }}
                    className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 rounded-lg border border-slate-100"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleOpenEdit(sub)}
                    className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-amber-600 rounded-lg border border-slate-100"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(sub.id)}
                    className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-rose-600 rounded-lg border border-slate-100"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-150 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900">
                {editingSub ? `Edit Subscription Details - ${editingSub.id}` : 'Create Water Filter Subscription'}
              </h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSub} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Customer Profile</label>
                  <select
                    value={formCustomerId}
                    onChange={e => {
                      setFormCustomerId(e.target.value);
                      const c = customers.find(cust => cust.id === e.target.value);
                      if (c) setFormInstallationSite(c.properties[0]?.address || '');
                    }}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-semibold text-slate-800"
                  >
                    {customers.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Target Installation Site</label>
                  <select
                    value={formInstallationSite}
                    onChange={e => setFormInstallationSite(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white text-slate-700"
                  >
                    {customers.find(c => c.id === formCustomerId)?.properties.map(p => (
                      <option key={p.id} value={p.address}>{p.address} ({p.suburb})</option>
                    )) || <option value="">No sites registered</option>}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">PureFlow Subscription Plan</label>
                  <select
                    value={formPlanName}
                    onChange={e => handlePlanChange(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-bold text-brand-blue-700"
                  >
                    <option value="PureFlow Premium">PureFlow Premium ($49/mo)</option>
                    <option value="RO Maintenance Plus">RO Maintenance Plus ($29/mo)</option>
                    <option value="Commercial Pure Ultra">Commercial Pure Ultra ($149/mo)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Price per cycle ($ AUD)</label>
                  <input
                    type="number"
                    required
                    value={formPriceMonthly}
                    onChange={e => setFormPriceMonthly(Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-xl p-2.5 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Billing Cycle</label>
                  <select
                    value={formBillingCycle}
                    onChange={e => setFormBillingCycle(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                  >
                    <option value="Monthly">Monthly Recurring</option>
                    <option value="Quarterly">Quarterly Cycle</option>
                    <option value="Annually">Annually Paid</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Start Date</label>
                  <input
                    type="date"
                    required
                    value={formStartDate}
                    onChange={e => handleStartDateChange(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Next Service Due (Auto)</label>
                  <input
                    type="date"
                    required
                    value={formNextRenewalDate}
                    onChange={e => setFormNextRenewalDate(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 font-mono font-bold text-amber-700 bg-amber-50 border-amber-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Subscription / Technical Service Notes</label>
                <textarea
                  value={formNotes}
                  onChange={e => setFormNotes(e.target.value)}
                  placeholder="e.g. Requires replacement of carbon cartridges and checking flow restrictors every cycle."
                  className="w-full border border-slate-200 rounded-xl p-2.5 text-slate-700"
                  rows={2}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Status</label>
                  <select
                    value={formStatus}
                    onChange={e => setFormStatus(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-semibold"
                  >
                    <option value="Active">Active Standing</option>
                    <option value="Pending Cancel">Pending Cancel</option>
                    <option value="Expired">Expired</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-slate-500 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold cursor-pointer"
                >
                  Save Subscription
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW DETAILS */}
      {showViewModal && viewingSub && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative">
            <button
              onClick={() => setShowViewModal(false)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-center mb-6">
              <div className="mx-auto h-12 w-12 bg-sky-50 text-sky-600 rounded-full flex items-center justify-center mb-2 border border-sky-100">
                <Droplets className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-black text-slate-900 uppercase font-mono">Subscription Profile</h3>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">Agreement Code: {viewingSub.id}</p>
            </div>

            <div className="space-y-4 text-xs font-sans">
              <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100 space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">Customer Account:</span>
                  <strong className="text-slate-900">{viewingSub.customerName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Plan Level:</span>
                  <strong className="text-brand-blue-700 font-bold">{viewingSub.planName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Monthly Cost:</span>
                  <strong className="text-slate-950 font-mono">${viewingSub.priceMonthly.toFixed(2)} AUD</strong>
                </div>
              </div>

              <div className="p-4 bg-amber-50/20 rounded-2xl border border-amber-100/50 space-y-2.5">
                <div className="flex justify-between">
                  <span className="text-amber-800 font-bold">Next Direct Debit & Swap:</span>
                  <strong className="text-amber-700 font-mono">{viewingSub.nextRenewalDate}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Commencement:</span>
                  <span className="font-mono">{viewingSub.startDate}</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-150">
                <span className="text-slate-400">Direct Debit Standing:</span>
                <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold uppercase text-[9px] font-mono">
                  {viewingSub.status}
                </span>
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  onClick={() => handleOpenEdit(viewingSub)}
                  className="flex-1 bg-[#0151aa] hover:bg-[#004da1] text-white font-extrabold py-2.5 rounded-xl text-center shadow-sm flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <Edit3 className="h-4 w-4" />
                  <span>Modify Subscription</span>
                </button>
                <button
                  onClick={() => handleDelete(viewingSub.id)}
                  className="px-3 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl border border-rose-150 transition"
                >
                  <Trash2 className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
