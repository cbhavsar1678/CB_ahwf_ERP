/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Menu, 
  RefreshCw, 
  Wifi, 
  WifiOff, 
  Sparkles, 
  Droplets,
  ServerCrash,
  Briefcase,
  User,
  MapPin,
  Clock,
  DollarSign
} from 'lucide-react';

// Domain imports
import { 
  Customer, 
  Lead, 
  Technician, 
  Job, 
  Subscription, 
  InventoryItem, 
  Supplier, 
  Quote, 
  Invoice, 
  Payment, 
  Expense, 
  SupportTicket, 
  KnowledgeArticle, 
  Announcement, 
  MarketingCampaign, 
  ReferralTracker, 
  Taxonomy, 
  Property,
  PurchaseOrder,
  SupplierReturn
} from './types';

// Mock Data imports
import { 
  INITIAL_CUSTOMERS, 
  INITIAL_LEADS, 
  INITIAL_TECHNICIANS, 
  INITIAL_JOBS, 
  INITIAL_WARRANTIES, 
  INITIAL_SUBSCRIPTIONS, 
  INITIAL_INVENTORY, 
  INITIAL_SUPPLIERS, 
  INITIAL_QUOTES, 
  INITIAL_INVOICES, 
  INITIAL_PAYMENTS, 
  INITIAL_EXPENSES, 
  INITIAL_TICKETS, 
  KNOWLEDGE_BASE, 
  FAQS, 
  SYSTEM_ANNOUNCEMENTS, 
  MARKETING_CAMPAIGNS, 
  REFERRAL_TRACKERS, 
  INITIAL_TAXONOMY, 
  INITIAL_TEMPLATE_ENGINES 
} from './data/mockData';

// Component Views
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import CRMView from './components/CRMView';
import OperationsView from './components/OperationsView';
import ResourcesView from './components/ResourcesView';
import FinanceView from './components/FinanceView';
import ReportsView from './components/ReportsView';
import SupportView from './components/SupportView';
import MarketingView from './components/MarketingView';
import SettingsView from './components/SettingsView';
import SystemAdminView from './components/SystemAdminView';
import LaravelBlueprintView from './components/LaravelBlueprintView';

export default function App() {
  const [currentModule, setCurrentModule] = useState<string>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSynced, setIsSynced] = useState(true);
  const [syncing, setSyncing] = useState(false);
  
  // Custom sidebar background option
  const [sidebarBg, setSidebarBg] = useState<'navy' | 'blue' | 'dark' | 'glass'>(() => {
    return (localStorage.getItem('ahwf_sidebar_bg') as any) || 'navy';
  });

  // Global Quick Task Modal State
  const [globalQuickTaskOpen, setGlobalQuickTaskOpen] = useState(false);
  const [qtCustomer, setQtCustomer] = useState('');
  const [qtAddress, setQtAddress] = useState('');
  const [qtTech, setQtTech] = useState('');
  const [qtType, setQtType] = useState<'Installation' | 'Repair' | 'Routine Service' | 'Emergency'>('Routine Service');
  const [qtDate, setQtDate] = useState('2026-07-15');
  const [qtTime, setQtTime] = useState('Morning (8AM-12PM)');
  const [qtPrice, setQtPrice] = useState(195);

  // APP STATES
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [technicians, setTechnicians] = useState<Technician[]>(INITIAL_TECHNICIANS);
  const [jobs, setJobs] = useState<Job[]>(INITIAL_JOBS);
  const [warranties, setWarranties] = useState(INITIAL_WARRANTIES);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(INITIAL_SUBSCRIPTIONS);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [suppliers, setSuppliers] = useState<Supplier[]>(INITIAL_SUPPLIERS);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);
  const [supplierReturns, setSupplierReturns] = useState<SupplierReturn[]>([]);
  const [quotes, setQuotes] = useState<Quote[]>(INITIAL_QUOTES);
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [payments, setPayments] = useState<Payment[]>(INITIAL_PAYMENTS);
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);
  const [tickets, setTickets] = useState<SupportTicket[]>(INITIAL_TICKETS);
  const [announcements, setAnnouncements] = useState<Announcement[]>(SYSTEM_ANNOUNCEMENTS);
  const [campaigns, setCampaigns] = useState<MarketingCampaign[]>(MARKETING_CAMPAIGNS);
  const [referrals, setReferrals] = useState<ReferralTracker[]>(REFERRAL_TRACKERS);
  const [taxonomy, setTaxonomy] = useState<Taxonomy>(INITIAL_TAXONOMY);
  const [templateEngines, setTemplateEngines] = useState(INITIAL_TEMPLATE_ENGINES);

  const handleSyncTelemetry = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      setIsSynced(true);
    }, 1200);
  };

  const handleAddLead = (newLead: Omit<Lead, 'id' | 'createdAt'>) => {
    const nextId = `LEAD-00${leads.length + 1}`;
    const lead: Lead = {
      ...newLead,
      id: nextId,
      createdAt: '2026-07-15'
    };
    setLeads([lead, ...leads]);
  };

  const handleAddJob = (newJob: Omit<Job, 'id' | 'jobNo' | 'createdAt' | 'checklist'>) => {
    const nextId = `JOB-100${jobs.length + 1}`;
    const nextNo = `JOB-260715-${jobs.length + 1}`;
    const job: Job = {
      ...newJob,
      id: nextId,
      jobNo: nextNo,
      createdAt: '2026-07-15',
      checklist: {
        preInstallInspection: false,
        pressureTestPsi: 0,
        membraneSealed: false,
        flushExecuted: false,
        leakCheckPassed: false,
        customerSigned: false
      }
    };
    setJobs([job, ...jobs]);
  };

  const handleUpdateJobChecklist = (jobId: string, checklistField: string, value: boolean | number) => {
    setJobs(jobs.map(j => {
      if (j.id === jobId) {
        return {
          ...j,
          checklist: { ...j.checklist, [checklistField]: value }
        };
      }
      return j;
    }));
  };

  const handleUpdateJobStatus = (jobId: string, status: Job['status']) => {
    setJobs(jobs.map(j => {
      if (j.id === jobId) {
        return { ...j, status };
      }
      return j;
    }));
  };

  const handleAddInventoryItem = (newItem: Omit<InventoryItem, 'id'>) => {
    const item: InventoryItem = {
      ...newItem,
      id: `ITEM-0${inventory.length + 1}`
    };
    setInventory([item, ...inventory]);
  };

  const handleAddPurchaseOrder = (newPo: Omit<PurchaseOrder, 'id' | 'poNo' | 'createdAt'>) => {
    const po: PurchaseOrder = {
      ...newPo,
      id: `PO-${Date.now()}`,
      poNo: `PO-AHWF-${purchaseOrders.length + 1}`,
      createdAt: '2026-07-15'
    };
    
    // Automatically restock inventory items when a purchase order is dispatched (Full-stack simulated synchronization)
    setPurchaseOrders([po, ...purchaseOrders]);
    
    setInventory(prev => prev.map(item => {
      const orderedItem = po.items.find(pi => pi.itemId === item.id);
      if (orderedItem) {
        return {
          ...item,
          stockLevel: item.stockLevel + orderedItem.quantity
        };
      }
      return item;
    }));
  };

  const handleAddExpense = (exp: Omit<Expense, 'id'>) => {
    const item: Expense = {
      ...exp,
      id: `EXP-${Date.now()}`
    };
    setExpenses([item, ...expenses]);
  };

  const handleRecordPayment = (pay: Omit<Payment, 'id' | 'createdAt'>) => {
    const payment: Payment = {
      ...pay,
      id: `PAY-${Date.now()}`,
      createdAt: '2026-07-15'
    };
    setPayments([payment, ...payments]);
  };

  const handleAddTicket = (t: Omit<SupportTicket, 'id' | 'createdAt'>) => {
    const ticket: SupportTicket = {
      ...t,
      id: `TCK-0${tickets.length + 1}`,
      createdAt: '2026-07-15'
    };
    setTickets([ticket, ...tickets]);
  };

  const handleAddCampaign = (c: Omit<MarketingCampaign, 'id'>) => {
    const campaign: MarketingCampaign = {
      ...c,
      id: `CAM-${Date.now()}`
    };
    setCampaigns([campaign, ...campaigns]);
  };

  const handleAddProperty = (customerId: string, prop: Omit<Property, 'id'>) => {
    setCustomers(customers.map(c => {
      if (c.id === customerId) {
        const newProp: Property = {
          ...prop,
          id: `PROP-${Date.now()}`
        };
        return {
          ...c,
          properties: [...c.properties, newProp]
        };
      }
      return c;
    }));
  };

  const handleUpdateLeadStatus = (leadId: string, status: Lead['status']) => {
    setLeads(leads.map(l => {
      if (l.id === leadId) {
        return { ...l, status };
      }
      return l;
    }));
  };

  const handleConvertQuote = (quoteId: string) => {
    // Conversion logic
  };

  const handleSaveTemplate = (id: string, code: string) => {
    setTemplateEngines(templateEngines.map(t => {
      if (t.id === id) {
        return { ...t, rawBladeHtml: code };
      }
      return t;
    }));
  };

  const handleAddTaxonomyItem = (type: keyof Taxonomy, item: string) => {
    setTaxonomy({
      ...taxonomy,
      [type]: [...taxonomy[type], item]
    });
  };

  const handleApproveReferral = (id: string) => {
    setReferrals(referrals.map(r => {
      if (r.id === id) {
        return { ...r, status: 'Claimed' };
      }
      return r;
    }));
  };

  const handleSendRenewalNotice = (subId: string) => {
    alert(`PureFlow Contract renewal and direct debit notification sent for ID: ${subId}`);
  };

  const handleGlobalQuickTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qtCustomer || !qtAddress || !qtTech) {
      alert("Please choose a Customer, Address and Contractor.");
      return;
    }
    const selectedTech = technicians.find(t => t.id === qtTech);
    const selectedCust = customers.find(c => c.id === qtCustomer);
    
    handleAddJob({
      customerId: qtCustomer,
      customerName: selectedCust ? selectedCust.name : 'Walk-in Client',
      propertyAddress: qtAddress,
      technicianId: qtTech,
      technicianName: selectedTech ? selectedTech.name : 'Unassigned',
      jobType: qtType,
      scheduledDate: qtDate,
      timeSlot: qtTime,
      status: 'Pending',
      price: Number(qtPrice),
      warrantyPeriodMonths: 12
    });

    setGlobalQuickTaskOpen(false);
    setQtCustomer('');
    setQtAddress('');
    setQtTech('');
    setQtPrice(195);
    alert("✓ Dispatch service job registered and synchronized to on-field subcontractor tablet!");
  };

  const renderActiveModule = () => {
    switch (currentModule) {
      case 'dashboard':
        return (
          <DashboardView
            jobs={jobs}
            leads={leads}
            customers={customers}
            technicians={technicians}
            subscriptions={subscriptions}
            inventory={inventory}
            onAddLead={handleAddLead}
            onAddJob={handleAddJob}
            setCurrentModule={setCurrentModule}
          />
        );
      case 'crm':
        return (
          <CRMView
            customers={customers}
            setCustomers={setCustomers}
            leads={leads}
            setLeads={setLeads}
            quotes={quotes}
            setQuotes={setQuotes}
            subscriptions={subscriptions}
            onAddProperty={handleAddProperty}
            onUpdateLeadStatus={handleUpdateLeadStatus}
            onConvertQuote={handleConvertQuote}
          />
        );
      case 'operations':
        return (
          <OperationsView
            jobs={jobs}
            setJobs={setJobs}
            subscriptions={subscriptions}
            setSubscriptions={setSubscriptions}
            warranties={warranties}
            setWarranties={setWarranties}
            technicians={technicians}
            customers={customers}
            onUpdateJobChecklist={handleUpdateJobChecklist}
            onUpdateJobStatus={handleUpdateJobStatus}
            onSendRenewalNotice={handleSendRenewalNotice}
          />
        );
      case 'resources':
        return (
          <ResourcesView
            technicians={technicians}
            inventory={inventory}
            suppliers={suppliers}
            purchaseOrders={purchaseOrders}
            supplierReturns={supplierReturns}
            onAddInventoryItem={handleAddInventoryItem}
            onAddPurchaseOrder={handleAddPurchaseOrder}
          />
        );
      case 'finance':
        return (
          <FinanceView
            invoices={invoices}
            payments={payments}
            expenses={expenses}
            onAddExpense={handleAddExpense}
            onRecordPayment={handleRecordPayment}
          />
        );
      case 'reports':
        return (
          <ReportsView
            jobs={jobs}
            subscriptions={subscriptions}
            inventory={inventory}
            technicians={technicians}
          />
        );
      case 'support':
        return (
          <SupportView
            tickets={tickets}
            knowledgeBase={KNOWLEDGE_BASE}
            faqs={FAQS}
            announcements={announcements}
            onAddTicket={handleAddTicket}
          />
        );
      case 'marketing':
        return (
          <MarketingView
            campaigns={campaigns}
            referrals={referrals}
            onAddCampaign={handleAddCampaign}
            onApproveReferral={handleApproveReferral}
          />
        );
      case 'settings':
        return (
          <SettingsView
            templateEngines={templateEngines}
            onSaveTemplate={handleSaveTemplate}
          />
        );
      case 'sysadmin':
        return (
          <SystemAdminView
            taxonomy={taxonomy}
            onAddTaxonomyItem={handleAddTaxonomyItem}
          />
        );
      case 'blueprints':
        return <LaravelBlueprintView />;
      default:
        return <div className="text-center py-20">Under Construction</div>;
    }
  };

  const activeLabel = {
    dashboard: 'General Command Center',
    crm: 'Client Relations & Pipelines',
    operations: 'Field Dispatch & Calibration',
    resources: 'Asset Ledger & Contractors',
    finance: 'Accounts Receivables',
    reports: 'Business Performance Indexes',
    support: 'Incident Response Tickets',
    marketing: 'SMS & WhatsApp Channels',
    settings: 'RBAC & Template Engines',
    sysadmin: 'Global System Taxonomies',
    blueprints: 'Laravel PHP Blueprint'
  }[currentModule] || 'Command Center';

  return (
    <div className="flex bg-[#F8FAFC] min-h-screen text-slate-800 antialiased font-sans">
      {/* SIDEBAR NAVIGATION (Desktop and Mobile overlay) */}
      <Sidebar
        currentModule={currentModule}
        setCurrentModule={setCurrentModule}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        sidebarBg={sidebarBg}
        setSidebarBg={setSidebarBg}
      />

      {/* MAIN CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* HEADER */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 z-30 font-sans">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-1.5 rounded-xl text-slate-500 hover:bg-slate-50 md:hidden shrink-0"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 tracking-tight font-sans">
                {activeLabel}
              </h2>
              <p className="text-[10px] text-slate-400 font-mono hidden sm:block">
                HydroFlow // Platform Matrix Engine // July 15, 2026
              </p>
            </div>
          </div>

          {/* Sync status / telemetry indicator */}
          <div className="flex items-center space-x-3">
            {/* Quick Task Modal Trigger */}
            <button
              onClick={() => setGlobalQuickTaskOpen(true)}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl text-[10px] font-black font-mono transition shrink-0 shadow-xs cursor-pointer border border-[#0151aa]"
            >
              <span className="text-brand-gold-300 font-extrabold text-xs">+</span>
              <span>Quick Task</span>
            </button>

            <button
              onClick={handleSyncTelemetry}
              disabled={syncing}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-[10px] font-bold font-mono transition shrink-0 border border-slate-200/50"
            >
              <RefreshCw className={`h-3.5 w-3.5 text-brand-blue-600 ${syncing ? 'animate-spin' : ''}`} />
              <span>{syncing ? 'Syncing...' : 'Force Sync'}</span>
            </button>

            <div className="flex items-center space-x-1 font-mono text-[10px] font-bold">
              {isSynced ? (
                <>
                  <Wifi className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-emerald-600 hidden sm:inline">OFFLINE-READY</span>
                </>
              ) : (
                <>
                  <WifiOff className="h-3.5 w-3.5 text-amber-500" />
                  <span className="text-amber-600 hidden sm:inline">CACHED STATE</span>
                </>
              )}
            </div>
          </div>
        </header>

        {/* CONTAINER CONTENT VIEW - FLUID (No max-width limits, no extra empty spaces) */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6 w-full">
          <div className="space-y-6 w-full">
            {renderActiveModule()}
          </div>
        </main>
      </div>

      {/* GLOBAL QUICK TASK DIALOG OVERLAY */}
      {globalQuickTaskOpen && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 lg:p-8 shadow-2xl border border-slate-150 animate-scale-up text-xs space-y-5">
            <div className="flex items-center space-x-2.5 border-b border-slate-100 pb-4">
              <div className="p-1.5 bg-[#0151aa]/15 rounded-xl text-[#0151aa]">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-black text-slate-900 tracking-tight">Rapid Field Task Dispatch</h3>
                <p className="text-[10px] text-slate-400 font-mono">Create Dispatch Task & Checklist</p>
              </div>
            </div>

            <form onSubmit={handleGlobalQuickTaskSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] text-slate-400 uppercase font-bold font-mono mb-1">Select Customer Profile</label>
                <select
                  required
                  value={qtCustomer}
                  onChange={e => {
                    setQtCustomer(e.target.value);
                    const selected = customers.find(c => c.id === e.target.value);
                    if (selected && selected.properties.length > 0) {
                      setQtAddress(selected.properties[0].address + ', ' + selected.properties[0].suburb + ' ' + selected.properties[0].state);
                    }
                  }}
                  className="w-full border border-slate-200 rounded-xl p-2.5 focus:border-[#0151aa] text-slate-800 font-semibold"
                >
                  <option value="">-- Choose Customer --</option>
                  {customers.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.companyName || 'Residential'})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 uppercase font-bold font-mono mb-1">Site Service Address</label>
                <input
                  type="text"
                  required
                  value={qtAddress}
                  onChange={e => setQtAddress(e.target.value)}
                  placeholder="Street Address, Suburb State"
                  className="w-full border border-slate-200 rounded-xl p-2.5 focus:border-[#0151aa] text-slate-800 font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] text-slate-400 uppercase font-bold font-mono mb-1">Technician</label>
                  <select
                    required
                    value={qtTech}
                    onChange={e => setQtTech(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 focus:border-[#0151aa] text-slate-800 font-semibold"
                  >
                    <option value="">-- Assign Tech --</option>
                    {technicians.filter(t => t.status === 'Active').map(t => (
                      <option key={t.id} value={t.id}>{t.name} (${t.hourlyRate}/hr)</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 uppercase font-bold font-mono mb-1">Job Category Type</label>
                  <select
                    value={qtType}
                    onChange={e => setQtType(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 focus:border-[#0151aa] text-slate-800 font-semibold"
                  >
                    <option value="Installation">Installation Upgrade</option>
                    <option value="Repair">Emergency Repair</option>
                    <option value="Routine Service">Routine Service</option>
                    <option value="Emergency">Urgent Outage</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] text-slate-400 uppercase font-bold font-mono mb-1">Scheduled Date</label>
                  <input
                    type="date"
                    required
                    value={qtDate}
                    onChange={e => setQtDate(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 focus:border-[#0151aa] text-slate-800 font-bold font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 uppercase font-bold font-mono mb-1">Time Slot Window</label>
                  <select
                    value={qtTime}
                    onChange={e => setQtTime(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 focus:border-[#0151aa] text-slate-800 font-semibold"
                  >
                    <option value="Morning (8AM-12PM)">Morning (8AM-12PM)</option>
                    <option value="Afternoon (12PM-4PM)">Afternoon (12PM-4PM)</option>
                    <option value="Evening (4PM-8PM)">Evening (4PM-8PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 uppercase font-bold font-mono mb-1">Invoice Amount ($)</label>
                <input
                  type="number"
                  value={qtPrice}
                  onChange={e => setQtPrice(Number(e.target.value))}
                  className="w-full border border-slate-200 rounded-xl p-2.5 focus:border-[#0151aa] text-slate-800 font-black font-mono"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setGlobalQuickTaskOpen(false)}
                  className="px-4 py-2.5 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold shadow-sm cursor-pointer transition"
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
