/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  PlusCircle, 
  TrendingUp, 
  AlertTriangle, 
  ShieldCheck, 
  Calendar, 
  Clock, 
  User, 
  MapPin, 
  CheckCircle2, 
  Settings, 
  Plus, 
  Droplets,
  DollarSign,
  Briefcase
} from 'lucide-react';
import { Job, Lead, Customer, Technician, Subscription, InventoryItem } from '../types';
import AIControlHub from './AIControlHub';

interface DashboardViewProps {
  jobs: Job[];
  leads: Lead[];
  customers: Customer[];
  technicians: Technician[];
  subscriptions: Subscription[];
  inventory: InventoryItem[];
  onAddLead: (lead: Omit<Lead, 'id' | 'createdAt'>) => void;
  onAddJob: (job: Omit<Job, 'id' | 'jobNo' | 'createdAt' | 'checklist'>) => void;
  setCurrentModule: (mod: string) => void;
}

export default function DashboardView({
  jobs,
  leads,
  customers,
  technicians,
  subscriptions,
  inventory,
  onAddLead,
  onAddJob,
  setCurrentModule
}: DashboardViewProps) {
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [showJobModal, setShowJobModal] = useState(false);

  // New Lead form state
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadAddress, setLeadAddress] = useState('');
  const [leadProduct, setLeadProduct] = useState<any>('OXY RICH RO');
  const [leadValue, setLeadValue] = useState(1200);
  const [leadSource, setLeadSource] = useState('Google');

  // New Job form state
  const [jobCustomer, setJobCustomer] = useState('');
  const [jobAddress, setJobAddress] = useState('');
  const [jobTech, setJobTech] = useState('');
  const [jobType, setJobType] = useState<any>('Routine Service');
  const [jobDate, setJobDate] = useState('2026-07-15');
  const [jobTime, setJobTime] = useState<any>('Morning (8AM-12PM)');
  const [jobPrice, setJobPrice] = useState(195);

  // Calculate Metrics
  const activeSubs = subscriptions.filter(s => s.status === 'Active').length;
  const lowStockCount = inventory.filter(i => i.stockLevel <= i.reorderLevel).length;
  const mtdRevenue = jobs
    .filter(j => j.status === 'Completed')
    .reduce((sum, j) => sum + j.price, 0) + 
    subscriptions.filter(s => s.status === 'Active').reduce((sum, s) => sum + s.priceMonthly, 0);

  const wholeHouseSales = 12;
  const oxyRichSales = 18;
  const totalMainProductSales = wholeHouseSales + oxyRichSales;
  const jobsToday = jobs.filter(j => j.scheduledDate === '2026-07-15').length;
  const overdueInvoices = 3;
  const openLeads = leads.filter(l => l.status !== 'Won' && l.status !== 'Lost').length;
  const activeCustomers = customers.filter(c => c.status === 'Active').length;
  const warrantiesExpiring = 2;
  const avgRating = 4.8;

  // Filter Jobs for 3-Day Window: 2026-07-14, 2026-07-15, 2026-07-16
  const [dayFilter, setDayFilter] = useState<'All' | '2026-07-14' | '2026-07-15' | '2026-07-16'>('2026-07-15');
  const filteredJobs = jobs.filter(j => {
    if (dayFilter === 'All') {
      return ['2026-07-14', '2026-07-15', '2026-07-16'].includes(j.scheduledDate);
    }
    return j.scheduledDate === dayFilter;
  });

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName || !leadEmail) return;
    onAddLead({
      customerName: leadName,
      email: leadEmail,
      phone: leadPhone,
      propertyAddress: leadAddress,
      productOfInterest: leadProduct,
      source: leadSource,
      status: 'New',
      estimatedValue: Number(leadValue)
    });
    setLeadName('');
    setLeadEmail('');
    setLeadPhone('');
    setLeadAddress('');
    setShowLeadModal(false);
  };

  const handleJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobCustomer || !jobAddress || !jobTech) return;
    const selectedTech = technicians.find(t => t.id === jobTech);
    const selectedCust = customers.find(c => c.id === jobCustomer);
    onAddJob({
      customerId: jobCustomer,
      customerName: selectedCust ? selectedCust.name : 'Walk-in Client',
      propertyAddress: jobAddress,
      technicianId: jobTech,
      technicianName: selectedTech ? selectedTech.name : 'Unassigned',
      jobType,
      scheduledDate: jobDate,
      timeSlot: jobTime,
      status: 'Pending',
      price: Number(jobPrice),
      warrantyPeriodMonths: 12
    });
    setShowJobModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Banner / Title */}
      <div className="relative overflow-hidden flex flex-col md:flex-row md:items-center md:justify-between bg-gradient-to-br from-brand-navy-900 via-brand-navy-950 to-brand-blue-900 rounded-3xl p-8 text-white border border-brand-navy-800 shadow-lg">
        {/* Abstract subtle background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue-500/15 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
        <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-brand-gold-500/5 rounded-full blur-2xl pointer-events-none"></div>

        <div className="relative z-10 mb-6 md:mb-0">
          <div className="flex items-center space-x-2.5">
            <div className="bg-brand-blue-500/25 p-1.5 rounded-xl border border-brand-blue-500/35 animate-pulse">
              <Droplets className="h-6 w-6 text-brand-blue-300" />
            </div>
            <h1 className="text-2xl font-black tracking-tight font-sans">HydroFlow <span className="text-brand-gold-400">Aussie Enterprise</span></h1>
          </div>
          <p className="text-brand-navy-200 text-xs mt-2 font-sans max-w-lg leading-relaxed">
            Water Treatment Field Dispatch, Subscription Matrix & Livewire Sync Engine
          </p>
        </div>
        
        {/* Quick Actions Panel */}
        <div className="relative z-10 flex items-center space-x-3">
          <button
            id="quick-new-lead-btn"
            onClick={() => setShowLeadModal(true)}
            className="bg-white/5 hover:bg-white/10 text-white transition-all px-4 py-2.5 rounded-2xl text-xs font-semibold flex items-center space-x-1.5 border border-white/10 backdrop-blur-sm hover:border-white/20 active:scale-98"
          >
            <Plus className="h-4 w-4 text-brand-gold-400" />
            <span>New CRM Lead</span>
          </button>
          <button
            id="quick-new-job-btn"
            onClick={() => setShowJobModal(true)}
            className="bg-brand-gold-500 hover:bg-brand-gold-600 text-brand-navy-950 hover:text-brand-navy-950 transition-all px-4 py-2.5 rounded-2xl text-xs font-black flex items-center space-x-1.5 shadow-md shadow-brand-gold-900/20 hover:shadow-brand-gold-900/40 border border-brand-gold-400/20 active:scale-98"
          >
            <PlusCircle className="h-4 w-4" />
            <span>Dispatch Service</span>
          </button>
        </div>
      </div>

      {/* Operational Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {/* MTD REVENUE */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs hover:border-brand-blue-500/30 transition-all duration-300">
          <span className="text-[9px] font-bold text-slate-400 font-mono tracking-wider block uppercase">
            MTD Revenue (Jobs + Subs)
          </span>
          <span className="text-lg font-black text-slate-800 font-mono mt-1 block">
            ${mtdRevenue.toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          <span className="text-emerald-500 text-[9px] font-bold flex items-center space-x-0.5 mt-1">
            <TrendingUp className="h-2.5 w-2.5" />
            <span>+18.4% MTD</span>
          </span>
        </div>

        {/* JOBS TODAY */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs hover:border-brand-blue-500/30 transition-all duration-300">
          <span className="text-[9px] font-bold text-slate-400 font-mono tracking-wider block uppercase">
            Jobs Scheduled Today
          </span>
          <span className="text-lg font-black text-brand-blue-600 font-mono mt-1 block">
            {jobsToday} Dispatches
          </span>
          <span className="text-slate-400 text-[9px] font-bold block mt-1">
            100% tech assigned
          </span>
        </div>

        {/* OVERDUE INVOICES */}
        <div className="bg-white rounded-2xl p-4 border border-rose-100 hover:border-rose-300 shadow-xs transition-all duration-300">
          <span className="text-[9px] font-bold text-rose-500 font-mono tracking-wider block uppercase">
            Overdue Invoices
          </span>
          <span className="text-lg font-black text-rose-600 font-mono mt-1 block">
            {overdueInvoices} Overdue
          </span>
          <span className="text-rose-400 text-[9px] font-bold block mt-1">
            Total outstanding: $980
          </span>
        </div>

        {/* ACTIVE SUBSCRIPTIONS */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs hover:border-brand-gold-500/30 transition-all duration-300">
          <span className="text-[9px] font-bold text-slate-400 font-mono tracking-wider block uppercase">
            Active Subscriptions
          </span>
          <span className="text-lg font-black text-slate-800 font-mono mt-1 block">
            {activeSubs} PureFlow
          </span>
          <span className="text-brand-blue-500 text-[9px] font-bold block mt-1">
            2 renewals in 30 days
          </span>
        </div>

        {/* INVENTORY ALERTS */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs hover:border-rose-400 transition-all duration-300">
          <span className="text-[9px] font-bold text-slate-400 font-mono tracking-wider block uppercase">
            Low Stock Alerts
          </span>
          <span className="text-lg font-black text-rose-600 font-mono mt-1 block">
            {lowStockCount} Items Low
          </span>
          <span className="text-amber-500 text-[9px] font-bold block mt-1">
            Reorder trigger hit
          </span>
        </div>

        {/* OPEN LEADS */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs hover:border-brand-blue-500/30 transition-all duration-300">
          <span className="text-[9px] font-bold text-slate-400 font-mono tracking-wider block uppercase">
            Open Pipelines Leads
          </span>
          <span className="text-lg font-black text-slate-800 font-mono mt-1 block">
            {openLeads} Leads
          </span>
          <span className="text-brand-blue-500 text-[9px] font-bold block mt-1">
            Est. value: $18,400
          </span>
        </div>

        {/* ACTIVE CUSTOMERS */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs hover:border-brand-blue-500/30 transition-all duration-300">
          <span className="text-[9px] font-bold text-slate-400 font-mono tracking-wider block uppercase">
            Active Customers
          </span>
          <span className="text-lg font-black text-slate-800 font-mono mt-1 block">
            {activeCustomers} Clients
          </span>
          <span className="text-emerald-500 text-[9px] font-bold block mt-1">
            100% active standing
          </span>
        </div>

        {/* EXPIRING WARRANTIES */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs hover:border-brand-blue-500/30 transition-all duration-300">
          <span className="text-[9px] font-bold text-slate-400 font-mono tracking-wider block uppercase">
            Warranties Expiring
          </span>
          <span className="text-lg font-black text-amber-600 font-mono mt-1 block">
            {warrantiesExpiring} Units
          </span>
          <span className="text-slate-400 text-[9px] font-bold block mt-1">
            Follow up initiated
          </span>
        </div>

        {/* CUSTOMER RATING */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs hover:border-brand-blue-500/30 transition-all duration-300">
          <span className="text-[9px] font-bold text-slate-400 font-mono tracking-wider block uppercase">
            Avg Customer Rating
          </span>
          <span className="text-lg font-black text-slate-800 font-mono mt-1 block">
            {avgRating} / 5.0
          </span>
          <span className="text-amber-400 text-[9px] font-extrabold block mt-1">
            ★★★★★ (98 reviews)
          </span>
        </div>

        {/* TOTAL MAIN PRODUCT SALES */}
        <div className="bg-white rounded-2xl p-4 border border-brand-blue-100 hover:border-brand-blue-300 shadow-xs transition-all duration-300 bg-gradient-to-br from-brand-blue-50/10 to-brand-blue-50/50">
          <span className="text-[9px] font-bold text-brand-blue-700 font-mono tracking-wider block uppercase">
            Total Main Product Sales
          </span>
          <span className="text-lg font-black text-brand-blue-800 font-mono mt-1 block">
            {totalMainProductSales} Systems
          </span>
          <span className="text-[9px] text-slate-500 block mt-1">
            Whole House: <strong>{wholeHouseSales}</strong> · RO: <strong>{oxyRichSales}</strong>
          </span>
        </div>
      </div>

      {/* 3-Day Dispatch Schedule Board */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 lg:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-5 mb-5 gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-800 flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-brand-blue-500" />
              <span>Dispatcher 3-Day Horizon Scheduling</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">View field dispatches across immediate tech time slots</p>
          </div>
          <div className="flex bg-slate-100 p-1 rounded-2xl text-xs font-semibold self-start sm:self-auto border border-slate-200/50">
            <button
              onClick={() => setDayFilter('2026-07-14')}
              className={`px-3.5 py-2 rounded-xl transition-all ${dayFilter === '2026-07-14' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Jul 14 (Yesterday)
            </button>
            <button
              onClick={() => setDayFilter('2026-07-15')}
              className={`px-3.5 py-2 rounded-xl transition-all ${dayFilter === '2026-07-15' ? 'bg-white text-brand-blue-600 shadow-xs font-bold' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Jul 15 (Today)
            </button>
            <button
              onClick={() => setDayFilter('2026-07-16')}
              className={`px-3.5 py-2 rounded-xl transition-all ${dayFilter === '2026-07-16' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Jul 16 (Tomorrow)
            </button>
            <button
              onClick={() => setDayFilter('All')}
              className={`px-3.5 py-2 rounded-xl transition-all ${dayFilter === 'All' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Show All
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredJobs.length === 0 ? (
            <div className="col-span-full py-12 text-center text-slate-400 text-xs">
              No jobs dispatched on this day filter.
            </div>
          ) : (
            filteredJobs.map((job) => (
              <div 
                key={job.id} 
                className={`p-5 rounded-2xl border transition-all duration-300 hover:shadow-xs flex flex-col justify-between h-48 ${
                  job.status === 'Completed' ? 'bg-emerald-50/20 border-emerald-100 hover:border-emerald-300' :
                  job.status === 'In Progress' ? 'bg-amber-50/20 border-amber-200 hover:border-amber-400' :
                  job.status === 'Dispatched' ? 'bg-brand-blue-50/20 border-brand-blue-100 hover:border-brand-blue-300' : 'bg-slate-50/50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold text-slate-500">{job.jobNo}</span>
                    <span className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded-full ${
                      job.status === 'Completed' ? 'bg-emerald-100/80 text-emerald-800' :
                      job.status === 'In Progress' ? 'bg-amber-100/80 text-amber-800' :
                      job.status === 'Dispatched' ? 'bg-brand-blue-100/80 text-brand-blue-800' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {job.status}
                    </span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-800 truncate">{job.customerName}</h3>
                  <p className="text-[10px] text-slate-400 truncate mt-0.5 flex items-center space-x-1">
                    <MapPin className="h-3 w-3 inline shrink-0 text-slate-400" />
                    <span>{job.propertyAddress}</span>
                  </p>
                  <p className="text-[11px] font-semibold text-slate-700 mt-2 flex items-center space-x-1">
                    <Clock className="h-3.5 w-3.5 text-brand-blue-500" />
                    <span>{job.timeSlot}</span>
                  </p>
                </div>
                <div className="border-t border-slate-100/80 pt-2.5 mt-2 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500 truncate">Tech: <strong className="text-slate-700">{job.technicianName}</strong></span>
                  <span className="font-mono font-bold text-slate-800 shrink-0 bg-slate-100 px-2 py-0.5 rounded-lg">${job.price}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Grid: CRM Pipeline Teaser & Stock Forecast Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Leads Funnel overview */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 lg:p-8">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
              <Briefcase className="h-4.5 w-4.5 text-brand-blue-500" />
              <span>CRM Lead Pipeline Health</span>
            </h3>
            <button 
              onClick={() => setCurrentModule('crm')}
              className="text-[11px] text-brand-blue-600 hover:text-brand-blue-700 font-semibold flex items-center space-x-1 transition-all"
            >
              <span>Full CRM Pipeline</span>
              <span>→</span>
            </button>
          </div>
          <div className="space-y-3.5">
            {leads.slice(0, 3).map((lead) => (
              <div key={lead.id} className="flex items-center justify-between p-4 bg-slate-50/50 rounded-2xl border border-slate-150 text-xs hover:bg-slate-50 transition-all duration-200">
                <div>
                  <h4 className="font-bold text-slate-800">{lead.customerName}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">{lead.productOfInterest} · {lead.source}</p>
                </div>
                <div className="flex items-center space-x-3 font-mono">
                  <span className="font-bold text-slate-700">${lead.estimatedValue}</span>
                  <span className={`px-2 py-0.5 rounded-lg text-[9px] font-bold ${
                    lead.status === 'Won' ? 'bg-emerald-100 text-emerald-800' :
                    lead.status === 'Quoted' ? 'bg-brand-blue-100 text-brand-blue-800' :
                    lead.status === 'In Progress' ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {lead.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Water Filtration Hardware Inventory Gauge */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 lg:p-8">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
              <Settings className="h-4.5 w-4.5 text-emerald-500" />
              <span>Telemetry Stock Allocation Alert</span>
            </h3>
            <button 
              onClick={() => setCurrentModule('resources')}
              className="text-[11px] text-emerald-600 hover:text-emerald-700 font-semibold flex items-center space-x-1 transition-all"
            >
              <span>Inventory Ledger</span>
              <span>→</span>
            </button>
          </div>
          <div className="space-y-4">
            {inventory.slice(0, 3).map((item) => {
              const stockPercent = Math.min((item.stockLevel / 150) * 100, 100);
              const isLow = item.stockLevel <= item.reorderLevel;
              return (
                <div key={item.id} className="text-xs">
                  <div className="flex justify-between mb-1.5">
                    <span className="font-semibold text-slate-700">{item.name}</span>
                    <span className={`font-mono font-bold ${isLow ? 'text-rose-600 animate-pulse' : 'text-slate-500'}`}>
                      {item.stockLevel} / 150 {item.uom} {isLow && '(LOW)'}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200/40">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${isLow ? 'bg-rose-500' : 'bg-teal-500'}`} 
                      style={{ width: `${stockPercent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* AI Controls & Voice Memos Command Center */}
      <AIControlHub leads={leads} technicians={technicians} jobs={jobs} />

      {/* NEW LEAD MODAL */}
      {showLeadModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-100 animate-scale-up">
            <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center space-x-2">
              <PlusCircle className="h-5 w-5 text-sky-600" />
              <span>Capture New Customer Inquiry</span>
            </h3>
            <form onSubmit={handleLeadSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Client Full Name</label>
                <input
                  type="text"
                  required
                  value={leadName}
                  onChange={e => setLeadName(e.target.value)}
                  placeholder="e.g. Timothy Vance"
                  className="w-full border border-slate-200 rounded-xl p-2.5 focus:outline-hidden focus:border-sky-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={leadEmail}
                    onChange={e => setLeadEmail(e.target.value)}
                    placeholder="name@service.com"
                    className="w-full border border-slate-200 rounded-xl p-2.5 focus:outline-hidden focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Phone</label>
                  <input
                    type="text"
                    value={leadPhone}
                    onChange={e => setLeadPhone(e.target.value)}
                    placeholder="0412 888 999"
                    className="w-full border border-slate-200 rounded-xl p-2.5 focus:outline-hidden focus:border-sky-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Service Address</label>
                <input
                  type="text"
                  value={leadAddress}
                  onChange={e => setLeadAddress(e.target.value)}
                  placeholder="e.g. 45 Queen St, Brisbane QLD"
                  className="w-full border border-slate-200 rounded-xl p-2.5 focus:outline-hidden focus:border-sky-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Purification Hardware</label>
                  <select
                    value={leadProduct}
                    onChange={e => setLeadProduct(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2 focus:outline-hidden focus:border-sky-500"
                  >
                    <option value="OXY RICH RO">OXY RICH RO System</option>
                    <option value="Whole House Filter">Whole House Filter</option>
                    <option value="UV Sterilizer">UV Sterilizer Unit</option>
                    <option value="Water Softener">Water Softener</option>
                    <option value="Alkaline RO System">Alkaline RO System</option>
                    <option value="Service Maintenance">General Maintenance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Estimated Value ($)</label>
                  <input
                    type="number"
                    value={leadValue}
                    onChange={e => setLeadValue(Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-xl p-2.5 focus:outline-hidden focus:border-sky-500 font-mono"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowLeadModal(false)}
                  className="px-4 py-2 text-slate-500 font-semibold hover:bg-slate-50 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl font-bold shadow-sm"
                >
                  Record Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DISPATCH JOB MODAL */}
      {showJobModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-100 animate-scale-up">
            <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center space-x-2">
              <Briefcase className="h-5 w-5 text-sky-600" />
              <span>Create Dispatch Task & Checklist</span>
            </h3>
            <form onSubmit={handleJobSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Select Customer Profile</label>
                <select
                  required
                  value={jobCustomer}
                  onChange={e => {
                    setJobCustomer(e.target.value);
                    const selected = customers.find(c => c.id === e.target.value);
                    if (selected && selected.properties.length > 0) {
                      setJobAddress(selected.properties[0].address + ', ' + selected.properties[0].suburb + ' ' + selected.properties[0].state);
                    }
                  }}
                  className="w-full border border-slate-200 rounded-xl p-2 focus:outline-hidden focus:border-sky-500"
                >
                  <option value="">-- Choose Customer --</option>
                  {customers.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.companyName || 'Residential'})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Site Service Address</label>
                <input
                  type="text"
                  required
                  value={jobAddress}
                  onChange={e => setJobAddress(e.target.value)}
                  placeholder="Street Address, Suburb State"
                  className="w-full border border-slate-200 rounded-xl p-2.5 focus:outline-hidden focus:border-sky-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Technician (ABN Certified)</label>
                  <select
                    required
                    value={jobTech}
                    onChange={e => setJobTech(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2 focus:outline-hidden focus:border-sky-500"
                  >
                    <option value="">-- Assign Contractor --</option>
                    {technicians.filter(t => t.status === 'Active').map(t => (
                      <option key={t.id} value={t.id}>{t.name} (${t.hourlyRate}/hr)</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Job Category Type</label>
                  <select
                    value={jobType}
                    onChange={e => setJobType(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2 focus:outline-hidden focus:border-sky-500"
                  >
                    <option value="Installation">Installation Upgrade</option>
                    <option value="Repair">Emergency Leak Repair</option>
                    <option value="Routine Service">Routine Service & Flush</option>
                    <option value="Emergency">Urgent Commercial Outage</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Scheduled Date</label>
                  <input
                    type="date"
                    required
                    value={jobDate}
                    onChange={e => setJobDate(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 focus:outline-hidden focus:border-sky-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Time Slot Window</label>
                  <select
                    value={jobTime}
                    onChange={e => setJobTime(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2 focus:outline-hidden focus:border-sky-500"
                  >
                    <option value="Morning (8AM-12PM)">Morning (8AM-12PM)</option>
                    <option value="Afternoon (12PM-4PM)">Afternoon (12PM-4PM)</option>
                    <option value="Evening (4PM-8PM)">Evening (4PM-8PM)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Invoice Amount ($)</label>
                <input
                  type="number"
                  value={jobPrice}
                  onChange={e => setJobPrice(Number(e.target.value))}
                  className="w-full border border-slate-200 rounded-xl p-2.5 focus:outline-hidden focus:border-sky-500 font-mono"
                />
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowJobModal(false)}
                  className="px-4 py-2 text-slate-500 font-semibold hover:bg-slate-50 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl font-bold shadow-sm"
                >
                  Approve & Dispatch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
