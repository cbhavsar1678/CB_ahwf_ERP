/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, 
  MapPin, 
  FileText, 
  Phone, 
  Mail, 
  Building2, 
  ChevronRight, 
  Plus, 
  Download, 
  CheckCircle,
  Clock,
  ExternalLink,
  Search,
  Check,
  Tag,
  Trash2,
  Edit3,
  Eye,
  Grid,
  List,
  Calendar,
  X,
  PlusCircle,
  TrendingUp,
  FileSpreadsheet,
  FileCheck
} from 'lucide-react';
import { Customer, Lead, Quote, Property, Subscription } from '../types';

interface CRMViewProps {
  customers: Customer[];
  setCustomers?: React.Dispatch<React.SetStateAction<Customer[]>>;
  leads: Lead[];
  setLeads?: React.Dispatch<React.SetStateAction<Lead[]>>;
  quotes: Quote[];
  setQuotes?: React.Dispatch<React.SetStateAction<Quote[]>>;
  subscriptions?: Subscription[];
  onAddProperty: (customerId: string, property: Omit<Property, 'id'>) => void;
  onUpdateLeadStatus: (leadId: string, status: Lead['status']) => void;
  onConvertQuote: (quoteId: string) => void;
}

export default function CRMView({
  customers,
  setCustomers,
  leads,
  setLeads,
  quotes,
  setQuotes,
  subscriptions = [],
  onAddProperty,
  onUpdateLeadStatus,
  onConvertQuote
}: CRMViewProps) {
  const [crmSubTab, setCrmSubTab] = useState<'leads' | 'customers' | 'quotes'>('leads');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(customers[0]?.id || null);

  // View modes
  const [leadViewMode, setLeadViewMode] = useState<'kanban' | 'list'>('kanban');
  const [customerViewMode, setCustomerViewMode] = useState<'list' | 'grid'>('list');
  const [quoteViewMode, setQuoteViewMode] = useState<'list' | 'grid'>('list');

  // Filters
  const [leadStatusFilter, setLeadStatusFilter] = useState<string>('All');
  const [customerStatusFilter, setCustomerStatusFilter] = useState<string>('All');
  const [quoteStatusFilter, setQuoteStatusFilter] = useState<string>('All');

  // Modals visibility
  const [showAddLeadModal, setShowAddLeadModal] = useState(false);
  const [showAddCustomerModal, setShowAddCustomerModal] = useState(false);
  const [showAddQuoteModal, setShowAddQuoteModal] = useState(false);
  
  const [showViewLeadModal, setShowViewLeadModal] = useState(false);
  const [showViewCustomerModal, setShowViewCustomerModal] = useState(false);
  const [showViewQuoteModal, setShowViewQuoteModal] = useState(false);

  const [showPropertyModal, setShowPropertyModal] = useState(false);

  // Currently editing/viewing entities
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [viewingLead, setViewingLead] = useState<Lead | null>(null);

  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [viewingCustomer, setViewingCustomer] = useState<Customer | null>(null);

  const [editingQuote, setEditingQuote] = useState<Quote | null>(null);
  const [viewingQuote, setViewingQuote] = useState<Quote | null>(null);

  // Contact/Lead Fields
  const [leadFirstName, setLeadFirstName] = useState('');
  const [leadLastName, setLeadLastName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadCompany, setLeadCompany] = useState('');
  const [leadStreet, setLeadStreet] = useState('');
  const [leadSuburb, setLeadSuburb] = useState('');
  const [leadPostcode, setLeadPostcode] = useState('');
  // Lead details
  const [leadSource, setLeadSource] = useState('Website Google');
  const [leadInterest, setLeadInterest] = useState('Whole House System');
  const [leadReferralCode, setLeadReferralCode] = useState('');
  const [leadNotes, setLeadNotes] = useState('');
  // Pipeline Settings
  const [leadStage, setLeadStage] = useState<'New' | 'In Progress' | 'Quoted' | 'Won' | 'Lost'>('New');
  const [leadAssignedTo, setLeadAssignedTo] = useState('Ben Plum');
  const [leadFollowUpDate, setLeadFollowUpDate] = useState('2026-07-20');
  const [leadFollowUpWithin, setLeadFollowUpWithin] = useState('3 Days');

  // Customer Fields
  const [custFirstName, setCustFirstName] = useState('');
  const [custLastName, setCustLastName] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [custPhonePrimary, setCustPhonePrimary] = useState('');
  const [custPhoneSecondary, setCustPhoneSecondary] = useState('');
  const [custDob, setCustDob] = useState('1985-06-12');
  const [custGstNumber, setCustGstNumber] = useState('');
  const [custCompany, setCustCompany] = useState('');
  const [custStreet, setCustStreet] = useState('');
  const [custSuburb, setCustSuburb] = useState('');
  const [custPostcode, setCustPostcode] = useState('');
  const [custState, setCustState] = useState('QLD');
  const [custStatus, setCustStatus] = useState<'Active' | 'Suspended'>('Active');

  // Quote Fields
  const [quoteCustomerName, setQuoteCustomerName] = useState('');
  const [quoteAmount, setQuoteAmount] = useState(850);
  const [quoteValidUntil, setQuoteValidUntil] = useState('2026-08-15');
  const [quoteStatus, setQuoteStatus] = useState<'Draft' | 'Sent' | 'Accepted' | 'Expired'>('Sent');
  const [quoteLineItems, setQuoteLineItems] = useState<string>('Triple Sediment filtration unit, Standard plumber brass fittings, 12 Months Warranty alignment');

  // Site property details
  const [propAddress, setPropAddress] = useState('');
  const [propSuburb, setPropSuburb] = useState('');
  const [propState, setPropState] = useState('QLD');
  const [propPostcode, setPropPostcode] = useState('');
  const [propType, setPropType] = useState<'Residential' | 'Commercial' | 'Industrial'>('Residential');
  const [propNotes, setPropNotes] = useState('');

  // Dashboard calculations for Customer tab
  const totalCustomers = customers.length;
  const activeSubs = subscriptions ? subscriptions.filter(s => s.status === 'Active').length : 3;
  const totalSubRevenue = subscriptions ? subscriptions.reduce((sum, s) => sum + s.priceMonthly, 0) : 185;

  // LEADS ACTIONS
  const handleOpenAddLead = () => {
    setEditingLead(null);
    setLeadFirstName('');
    setLeadLastName('');
    setLeadEmail('');
    setLeadPhone('');
    setLeadCompany('');
    setLeadStreet('');
    setLeadSuburb('');
    setLeadPostcode('');
    setLeadSource('Website Google');
    setLeadInterest('Whole House System');
    setLeadReferralCode('');
    setLeadNotes('');
    setLeadStage('New');
    setLeadAssignedTo('Ben Plum');
    setLeadFollowUpDate('2026-07-20');
    setLeadFollowUpWithin('3 Days');
    setShowAddLeadModal(true);
  };

  const handleOpenEditLead = (lead: Lead) => {
    const parts = lead.customerName.split(' ');
    setEditingLead(lead);
    setLeadFirstName(parts[0] || '');
    setLeadLastName(parts.slice(1).join(' ') || '');
    setLeadEmail(lead.email || '');
    setLeadPhone(lead.phone || '');
    setLeadCompany(lead.companyName || '');
    setLeadStreet(lead.propertyAddress || '');
    setLeadSuburb(lead.suburb || '');
    setLeadPostcode(lead.postcode || '');
    setLeadSource(lead.source);
    setLeadInterest(lead.productOfInterest);
    setLeadReferralCode('');
    setLeadNotes(lead.notes || '');
    setLeadStage(lead.status);
    setLeadAssignedTo('Ben Plum');
    setLeadFollowUpDate('2026-07-20');
    setLeadFollowUpWithin('3 Days');
    setShowAddLeadModal(true);
    setShowViewLeadModal(false);
  };

  const handleSaveLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!setLeads) return;

    const fullCustomerName = `${leadFirstName} ${leadLastName}`.trim();
    if (editingLead) {
      setLeads(prev => prev.map(l => l.id === editingLead.id ? {
        ...l,
        customerName: fullCustomerName,
        email: leadEmail,
        phone: leadPhone,
        companyName: leadCompany,
        propertyAddress: leadStreet,
        suburb: leadSuburb,
        postcode: leadPostcode,
        source: leadSource,
        productOfInterest: leadInterest,
        notes: leadNotes,
        status: leadStage,
        estimatedValue: l.estimatedValue
      } : l));
    } else {
      const newLead: Lead = {
        id: `LEAD-${Date.now().toString().slice(-4)}`,
        customerName: fullCustomerName,
        email: leadEmail,
        phone: leadPhone,
        companyName: leadCompany,
        propertyAddress: leadStreet,
        suburb: leadSuburb,
        postcode: leadPostcode,
        productOfInterest: leadInterest,
        estimatedValue: 1200,
        status: leadStage,
        source: leadSource,
        notes: leadNotes,
        createdAt: '2026-07-15'
      };
      setLeads(prev => [newLead, ...prev]);
    }
    setShowAddLeadModal(false);
  };

  const handleDeleteLead = (id: string) => {
    if (!setLeads) return;
    if (confirm("Are you sure you want to delete this lead?")) {
      setLeads(prev => prev.filter(l => l.id !== id));
      if (viewingLead?.id === id) setShowViewLeadModal(false);
    }
  };

  // CUSTOMERS ACTIONS
  const handleOpenAddCustomer = () => {
    setEditingCustomer(null);
    setCustFirstName('');
    setCustLastName('');
    setCustEmail('');
    setCustPhonePrimary('');
    setCustPhoneSecondary('');
    setCustDob('1985-06-12');
    setCustGstNumber('');
    setCustCompany('');
    setCustStreet('');
    setCustSuburb('');
    setCustPostcode('');
    setCustState('QLD');
    setCustStatus('Active');
    setShowAddCustomerModal(true);
  };

  const handleOpenEditCustomer = (cust: Customer) => {
    const parts = cust.name.split(' ');
    setEditingCustomer(cust);
    setCustFirstName(parts[0] || '');
    setCustLastName(parts.slice(1).join(' ') || '');
    setCustEmail(cust.email);
    setCustPhonePrimary(cust.phone);
    setCustPhoneSecondary('');
    setCustDob('1985-06-12');
    setCustGstNumber('');
    setCustCompany(cust.companyName || '');
    setCustStreet(cust.properties[0]?.address || '');
    setCustSuburb(cust.properties[0]?.suburb || '');
    setCustPostcode(cust.properties[0]?.postcode || '');
    setCustState(cust.properties[0]?.state || 'QLD');
    setCustStatus(cust.status);
    setShowAddCustomerModal(true);
    setShowViewCustomerModal(false);
  };

  const handleSaveCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!setCustomers) return;

    const fullCustName = `${custFirstName} ${custLastName}`.trim();
    if (editingCustomer) {
      setCustomers(prev => prev.map(c => c.id === editingCustomer.id ? {
        ...c,
        name: fullCustName,
        email: custEmail,
        phone: custPhonePrimary,
        companyName: custCompany,
        status: custStatus
      } : c));
    } else {
      const newCust: Customer = {
        id: `CUST-${Date.now().toString().slice(-4)}`,
        name: fullCustName,
        email: custEmail,
        phone: custPhonePrimary,
        companyName: custCompany,
        status: custStatus === 'Active' ? 'Active' : 'Inactive',
        createdAt: '2026-07-15',
        properties: [{
          id: `PROP-${Date.now().toString().slice(-4)}`,
          address: custStreet || '14 Depot Lane',
          suburb: custSuburb || 'Toowong',
          state: custState,
          postcode: custPostcode || '4066',
          propertyType: 'Residential',
          notes: 'Mains sediment filtration system installed.'
        }]
      };
      setCustomers(prev => [newCust, ...prev]);
    }
    setShowAddCustomerModal(false);
  };

  const handleDeleteCustomer = (id: string) => {
    if (!setCustomers) return;
    if (confirm("Are you sure you want to delete this customer?")) {
      setCustomers(prev => prev.filter(c => c.id !== id));
      if (viewingCustomer?.id === id) setShowViewCustomerModal(false);
    }
  };

  // QUOTES ACTIONS
  const handleOpenAddQuote = () => {
    setEditingQuote(null);
    setQuoteCustomerName(customers[0]?.name || '');
    setQuoteAmount(850);
    setQuoteValidUntil('2026-08-15');
    setQuoteStatus('Sent');
    setQuoteLineItems('Triple Sediment filtration unit, Standard plumber brass fittings, 12 Months Warranty alignment');
    setShowAddQuoteModal(true);
  };

  const handleOpenEditQuote = (q: Quote) => {
    setEditingQuote(q);
    setQuoteCustomerName(q.customerName);
    setQuoteAmount(q.totalAmount);
    setQuoteValidUntil(q.validUntil);
    setQuoteStatus(q.status);
    setQuoteLineItems('Triple Sediment filtration unit, Standard plumber brass fittings, 12 Months Warranty alignment');
    setShowAddQuoteModal(true);
    setShowViewQuoteModal(false);
  };

  const handleSaveQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!setQuotes) return;

    if (editingQuote) {
      setQuotes(prev => prev.map(q => q.id === editingQuote.id ? {
        ...q,
        customerName: quoteCustomerName,
        totalAmount: Number(quoteAmount),
        validUntil: quoteValidUntil,
        status: quoteStatus
      } : q));
    } else {
      const newQuote: Quote = {
        id: `QT-${Date.now().toString().slice(-4)}`,
        quoteNo: `QT-260715-${quotes.length + 1}`,
        customerId: `CUST-${Date.now().toString().slice(-4)}`,
        customerName: quoteCustomerName,
        items: [{ description: quoteLineItems, qty: 1, unitPrice: Number(quoteAmount), total: Number(quoteAmount) }],
        subtotal: Number(quoteAmount),
        taxRate: 0.10,
        taxAmount: Number(quoteAmount) * 0.10,
        totalAmount: Number(quoteAmount),
        validUntil: quoteValidUntil,
        status: quoteStatus as any,
        createdAt: '2026-07-15'
      };
      setQuotes(prev => [newQuote, ...prev]);
    }
    setShowAddQuoteModal(false);
  };

  const handleDeleteQuote = (id: string) => {
    if (!setQuotes) return;
    if (confirm("Are you sure you want to delete this quote estimate?")) {
      setQuotes(prev => prev.filter(q => q.id !== id));
      if (viewingQuote?.id === id) setShowViewQuoteModal(false);
    }
  };

  const handlePropertySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomerId || !propAddress || !propSuburb) return;
    onAddProperty(selectedCustomerId, {
      address: propAddress,
      suburb: propSuburb,
      state: propState,
      postcode: propPostcode,
      propertyType: propType,
      notes: propNotes
    });
    setPropAddress('');
    setPropSuburb('');
    setPropPostcode('');
    setPropNotes('');
    setShowPropertyModal(false);
  };

  // Export handlers
  const handleExportCSV = (type: string) => {
    let dataString = "";
    if (type === 'customers') {
      dataString = "ID,Name,Email,Phone,CompanyName,Status\n" + 
        customers.map(c => `"${c.id}","${c.name}","${c.email}","${c.phone}","${c.companyName || ''}","${c.status}"`).join("\n");
    } else if (type === 'leads') {
      dataString = "ID,Name,Email,Phone,Interest,Status,Source\n" + 
        leads.map(l => `"${l.id}","${l.customerName}","${l.email || ''}","${l.phone || ''}","${l.productOfInterest}","${l.status}","${l.source}"`).join("\n");
    } else {
      dataString = "QuoteID,CustomerName,Amount,Expiry,Status\n" + 
        quotes.map(q => `"${q.quoteNo}","${q.customerName}",${q.totalAmount},"${q.validUntil}","${q.status}"`).join("\n");
    }
    const blob = new Blob([dataString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahwf_${type}_report_${Date.now()}.csv`;
    link.click();
  };

  const handleExportPDF = (type: string) => {
    alert(`Compiling certified Australian Consumer Law (ACL) PDF document for ${type}...`);
    let details = "";
    if (type === 'customers') {
      details = customers.map(c => `${c.id} - ${c.name} - ${c.email} (${c.status})`).join("\n");
    } else if (type === 'leads') {
      details = leads.map(l => `${l.id} - ${l.customerName} - Interest: ${l.productOfInterest} - Stage: ${l.status}`).join("\n");
    } else {
      details = quotes.map(q => `${q.quoteNo} - ${q.customerName} - Total: $${q.totalAmount} (${q.status})`).join("\n");
    }
    const blob = new Blob([`====================================================\n   AUSSIE HOME WATER CERTIFIED CRM REPORT: ${type.toUpperCase()}\n====================================================\n\n${details}`], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahwf_certified_${type}_report_${Date.now()}.pdf`;
    link.click();
  };

  const selectedCustomer = customers.find(c => c.id === selectedCustomerId);

  // Filtered Lists
  const filteredLeads = leads.filter(l => {
    const matchesSearch = l.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          l.productOfInterest.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = leadStatusFilter === 'All' || l.status === leadStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredCustomers = customers.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (c.companyName && c.companyName.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = customerStatusFilter === 'All' || c.status === customerStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredQuotes = quotes.filter(q => {
    const matchesSearch = q.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          q.quoteNo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = quoteStatusFilter === 'All' || q.status === quoteStatusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Sub Tabs Selection Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-4 gap-4">
        <div className="flex space-x-1 bg-slate-100 p-1 rounded-2xl text-xs font-semibold border border-slate-200/50">
          <button
            onClick={() => { setCrmSubTab('leads'); setSearchTerm(''); }}
            className={`px-4.5 py-2.5 rounded-xl transition-all ${crmSubTab === 'leads' ? 'bg-white text-[#0151aa] shadow-sm font-bold' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Lead Pipelines
          </button>
          <button
            onClick={() => { setCrmSubTab('customers'); setSearchTerm(''); }}
            className={`px-4.5 py-2.5 rounded-xl transition-all ${crmSubTab === 'customers' ? 'bg-white text-[#0151aa] shadow-sm font-bold' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Customer Profiles & Sites
          </button>
          <button
            onClick={() => { setCrmSubTab('quotes'); setSearchTerm(''); }}
            className={`px-4.5 py-2.5 rounded-xl transition-all ${crmSubTab === 'quotes' ? 'bg-white text-[#0151aa] shadow-sm font-bold' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Quotes & Estimates
          </button>
        </div>

        {/* Global Export Options */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleExportCSV(crmSubTab)}
            className="px-3.5 py-2 border border-slate-200 bg-white rounded-xl hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center space-x-1.5 shadow-xs"
          >
            <Download className="h-4 w-4 text-[#0151aa]" />
            <span>CSV</span>
          </button>
          <button
            onClick={() => handleExportPDF(crmSubTab)}
            className="px-3.5 py-2 border border-slate-200 bg-white rounded-xl hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center space-x-1.5 shadow-xs"
          >
            <FileText className="h-4 w-4 text-[#0151aa]" />
            <span>PDF</span>
          </button>

          {crmSubTab === 'leads' && (
            <button
              onClick={handleOpenAddLead}
              className="px-4 py-2 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold text-xs flex items-center space-x-1.5 shadow-xs cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Add Lead</span>
            </button>
          )}

          {crmSubTab === 'customers' && (
            <button
              onClick={handleOpenAddCustomer}
              className="px-4 py-2 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold text-xs flex items-center space-x-1.5 shadow-xs cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Add Customer</span>
            </button>
          )}

          {crmSubTab === 'quotes' && (
            <button
              onClick={handleOpenAddQuote}
              className="px-4 py-2 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold text-xs flex items-center space-x-1.5 shadow-xs cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Add Quote</span>
            </button>
          )}
        </div>
      </div>

      {/* CUSTOMER PROFILE DASHBOARD MATRICES */}
      {crmSubTab === 'customers' && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase">Total Customers</span>
            <h3 className="text-xl font-black text-slate-900 font-mono mt-1">{totalCustomers} Clients</h3>
            <p className="text-[9px] text-emerald-500 font-bold mt-1">100% active on pipeline</p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase">New This Month</span>
            <h3 className="text-xl font-black text-slate-900 font-mono mt-1">1 Client</h3>
            <p className="text-[9px] text-slate-400 mt-1">Jul 2026 growth target</p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase">With Active Subscriptions</span>
            <h3 className="text-xl font-black text-slate-900 font-mono mt-1">{activeSubs} Subscribed</h3>
            <p className="text-[9px] text-indigo-500 font-bold mt-1">Automatic recurring filtration</p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase">Total Subscription Value</span>
            <h3 className="text-xl font-black text-[#0151aa] font-mono mt-1">${totalSubRevenue}/mo</h3>
            <p className="text-[9px] text-slate-400 mt-1">ARR value $2,220 AUD</p>
          </div>
        </div>
      )}

      {/* FILTER CONTROLS BAR */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-xl border border-slate-150 flex-1">
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder={`Filter ${crmSubTab} records...`}
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="bg-transparent focus:outline-hidden w-full text-slate-700 font-medium"
          />
        </div>

        <div className="flex items-center space-x-2">
          {crmSubTab === 'leads' && (
            <>
              <select
                value={leadStatusFilter}
                onChange={e => setLeadStatusFilter(e.target.value)}
                className="border border-slate-200 bg-white rounded-xl p-2.5 font-bold text-slate-600 cursor-pointer"
              >
                <option value="All">All Pipeline Stages</option>
                <option value="New">New</option>
                <option value="In Progress">In Progress</option>
                <option value="Quoted">Quoted</option>
                <option value="Won">Won</option>
                <option value="Lost">Lost</option>
              </select>

              <div className="flex items-center space-x-1 border border-slate-200 rounded-xl p-1 bg-slate-50">
                <button
                  onClick={() => setLeadViewMode('kanban')}
                  className={`p-1.5 rounded-lg transition ${leadViewMode === 'kanban' ? 'bg-white text-[#0151aa] shadow-xs' : 'text-slate-400'}`}
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setLeadViewMode('list')}
                  className={`p-1.5 rounded-lg transition ${leadViewMode === 'list' ? 'bg-white text-[#0151aa] shadow-xs' : 'text-slate-400'}`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </>
          )}

          {crmSubTab === 'customers' && (
            <>
              <select
                value={customerStatusFilter}
                onChange={e => setCustomerStatusFilter(e.target.value)}
                className="border border-slate-200 bg-white rounded-xl p-2.5 font-bold text-slate-600 cursor-pointer"
              >
                <option value="All">All Customer Statuses</option>
                <option value="Active">Active</option>
                <option value="Suspended">Suspended</option>
              </select>

              <div className="flex items-center space-x-1 border border-slate-200 rounded-xl p-1 bg-slate-50">
                <button
                  onClick={() => setCustomerViewMode('list')}
                  className={`p-1.5 rounded-lg transition ${customerViewMode === 'list' ? 'bg-white text-[#0151aa] shadow-xs' : 'text-slate-400'}`}
                >
                  <List className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setCustomerViewMode('grid')}
                  className={`p-1.5 rounded-lg transition ${customerViewMode === 'grid' ? 'bg-white text-[#0151aa] shadow-xs' : 'text-slate-400'}`}
                >
                  <Grid className="h-4 w-4" />
                </button>
              </div>
            </>
          )}

          {crmSubTab === 'quotes' && (
            <>
              <select
                value={quoteStatusFilter}
                onChange={e => setQuoteStatusFilter(e.target.value)}
                className="border border-slate-200 bg-white rounded-xl p-2.5 font-bold text-slate-600 cursor-pointer"
              >
                <option value="All">All Quotes</option>
                <option value="Draft">Draft</option>
                <option value="Sent">Sent</option>
                <option value="Accepted">Accepted</option>
                <option value="Expired">Expired</option>
              </select>

              <div className="flex items-center space-x-1 border border-slate-200 rounded-xl p-1 bg-slate-50">
                <button
                  onClick={() => setQuoteViewMode('list')}
                  className={`p-1.5 rounded-lg transition ${quoteViewMode === 'list' ? 'bg-white text-[#0151aa] shadow-xs' : 'text-slate-400'}`}
                >
                  <List className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setQuoteViewMode('grid')}
                  className={`p-1.5 rounded-lg transition ${quoteViewMode === 'grid' ? 'bg-white text-[#0151aa] shadow-xs' : 'text-slate-400'}`}
                >
                  <Grid className="h-4 w-4" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* LEAD PIPELINES VIEW */}
      {crmSubTab === 'leads' && (
        leadViewMode === 'kanban' ? (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {(['New', 'In Progress', 'Quoted', 'Won', 'Lost'] as const).map(stage => {
              const stageLeads = filteredLeads.filter(l => l.status === stage);
              return (
                <div key={stage} className="bg-slate-50/70 rounded-3xl p-4 border border-slate-200 flex flex-col min-h-[450px]">
                  <div className="flex items-center justify-between mb-4 border-b border-slate-200/60 pb-2">
                    <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider font-mono">
                      {stage}
                    </span>
                    <span className="bg-slate-200/85 text-slate-700 font-mono font-bold text-[10px] px-2 py-0.5 rounded-full">
                      {stageLeads.length}
                    </span>
                  </div>

                  <div className="space-y-3.5 flex-1 overflow-y-auto">
                    {stageLeads.map(lead => (
                      <div 
                        key={lead.id} 
                        className="bg-white rounded-2xl p-4 shadow-sm border border-slate-150 hover:border-brand-blue-400 hover:shadow-md transition-all duration-300 group relative"
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[9px] font-bold font-mono text-slate-400">{lead.id}</span>
                          <div className="flex items-center space-x-1">
                            <button
                              onClick={() => { setViewingLead(lead); setShowViewLeadModal(true); }}
                              className="p-1 text-slate-400 hover:text-brand-blue-600 rounded-lg hover:bg-slate-50"
                            >
                              <Eye className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => handleOpenEditLead(lead)}
                              className="p-1 text-slate-400 hover:text-amber-600 rounded-lg hover:bg-slate-50"
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteLead(lead.id)}
                              className="p-1 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <h4 className="font-bold text-xs text-slate-950 leading-snug">{lead.customerName}</h4>
                        
                        <div className="flex items-center space-x-1 text-[10px] text-brand-blue-600 font-bold bg-brand-blue-50 px-2 py-0.5 rounded-md mt-2 w-max border border-brand-blue-100/30">
                          <Tag className="h-3 w-3 text-brand-blue-500" />
                          <span>{lead.productOfInterest}</span>
                        </div>

                        <p className="text-[10px] text-slate-400 line-clamp-2 mt-1.5">
                          {lead.notes || 'No notes added.'}
                        </p>

                        <div className="border-t border-slate-100 mt-2.5 pt-2 flex items-center justify-between">
                          <span className="text-[10px] text-slate-400 font-mono">Est:</span>
                          <span className="text-xs font-bold text-slate-700 font-mono">${lead.estimatedValue}</span>
                        </div>
                      </div>
                    ))}
                    {stageLeads.length === 0 && (
                      <div className="text-center py-10 text-slate-400 text-[10px] italic">
                        Empty Stage
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* LEAD LIST VIEW */
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 font-mono font-bold border-b border-slate-200 uppercase tracking-wider">
                    <th className="p-4">Lead ID</th>
                    <th className="p-4">Customer Name</th>
                    <th className="p-4">Product interest</th>
                    <th className="p-4">Source</th>
                    <th className="p-4">Stage</th>
                    <th className="p-4 text-right">Est Value</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filteredLeads.map(l => (
                    <tr key={l.id} className="hover:bg-slate-50/50 transition">
                      <td className="p-4 font-mono font-bold text-slate-900">{l.id}</td>
                      <td className="p-4 font-bold text-slate-950">{l.customerName}</td>
                      <td className="p-4 font-medium text-slate-800">{l.productOfInterest}</td>
                      <td className="p-4 text-slate-500">{l.source}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                          l.status === 'Won' ? 'bg-emerald-100 text-emerald-800' :
                          l.status === 'Lost' ? 'bg-rose-100 text-rose-800' : 'bg-slate-200 text-slate-600'
                        }`}>
                          {l.status}
                        </span>
                      </td>
                      <td className="p-4 text-right font-mono font-bold text-slate-900">${l.estimatedValue}</td>
                      <td className="p-4 text-right space-x-1.5 shrink-0">
                        <button
                          onClick={() => { setViewingLead(l); setShowViewLeadModal(true); }}
                          className="p-1 text-slate-400 hover:text-brand-blue-600 rounded-lg hover:bg-slate-100"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleOpenEditLead(l)}
                          className="p-1 text-slate-400 hover:text-amber-600 rounded-lg hover:bg-slate-100"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteLead(l.id)}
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
        )
      )}

      {/* CUSTOMER PROFILES VIEW */}
      {crmSubTab === 'customers' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 bg-white rounded-3xl border border-slate-200 p-4 lg:p-5 space-y-3 shadow-sm">
            <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider mb-2">
              Customer List ({filteredCustomers.length})
            </h3>
            <div className="space-y-2 overflow-y-auto max-h-[500px]">
              {filteredCustomers.map(c => (
                <div
                  key={c.id}
                  onClick={() => setSelectedCustomerId(c.id)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                    selectedCustomerId === c.id 
                      ? 'border-brand-blue-500 bg-brand-blue-50/40 text-brand-blue-950 font-bold' 
                      : 'border-slate-100 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div>
                    <h4 className="text-xs font-bold text-slate-950">{c.name}</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">{c.companyName || 'Residential Client'}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 lg:p-8 shadow-sm">
            {selectedCustomer ? (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between border-b border-slate-150 pb-4">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-slate-400">{selectedCustomer.id}</span>
                    <h2 className="text-lg font-bold text-slate-900">{selectedCustomer.name}</h2>
                    {selectedCustomer.companyName && (
                      <p className="text-xs text-brand-blue-600 font-semibold flex items-center space-x-1 mt-0.5">
                        <Building2 className="h-3.5 w-3.5 text-brand-blue-500" />
                        <span>{selectedCustomer.companyName}</span>
                      </p>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 mt-2 sm:mt-0">
                    <button
                      onClick={() => handleOpenEditCustomer(selectedCustomer)}
                      className="p-2 text-slate-400 hover:text-amber-600 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-100"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteCustomer(selectedCustomer.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-100"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold font-mono ${
                      selectedCustomer.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {selectedCustomer.status}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <Mail className="h-4 w-4 text-slate-400" />
                    <span>{selectedCustomer.email}</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <Phone className="h-4 w-4 text-slate-400" />
                    <span>{selectedCustomer.phone}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider">
                      Installed Site Properties ({selectedCustomer.properties.length})
                    </h3>
                    <button
                      onClick={() => setShowPropertyModal(true)}
                      className="text-[11px] text-brand-blue-600 hover:underline font-bold flex items-center space-x-0.5"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add Site Property</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedCustomer.properties.map((prop) => (
                      <div key={prop.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50/30 flex flex-col justify-between">
                        <div>
                          <span className="bg-slate-200 text-slate-700 text-[9px] font-bold px-1.5 py-0.5 rounded font-mono uppercase">
                            {prop.propertyType}
                          </span>
                          <h4 className="text-xs font-bold text-slate-800 mt-2 flex items-center space-x-1">
                            <MapPin className="h-3.5 w-3.5 text-brand-blue-500 inline shrink-0" />
                            <span>{prop.address}</span>
                          </h4>
                          <p className="text-[10px] text-slate-500 ml-4.5">{prop.suburb}, {prop.state} {prop.postcode}</p>
                        </div>
                        {prop.notes && (
                          <div className="mt-3 text-[10px] bg-brand-blue-50/50 p-2 rounded-lg border border-brand-blue-100/50 text-slate-600 font-sans italic">
                            {prop.notes}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-20 text-slate-400 text-xs">
                <Users className="h-10 w-10 mx-auto text-slate-200 mb-2" />
                <span>Select a customer profile to view complete multi-site records</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* QUOTES & ESTIMATES VIEW */}
      {crmSubTab === 'quotes' && (
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-5 border-b border-slate-100">
            <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider">
              Quotes & Proposals Registry ({filteredQuotes.length})
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-mono font-bold border-b border-slate-200 uppercase tracking-wider">
                  <th className="p-4">Quote No</th>
                  <th className="p-4">Customer Account</th>
                  <th className="p-4">Valid Until</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Estimate Total</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredQuotes.map(q => (
                  <tr key={q.id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4 font-mono font-bold text-slate-900">{q.quoteNo}</td>
                    <td className="p-4 font-bold text-slate-950">{q.customerName}</td>
                    <td className="p-4 font-mono">{q.validUntil}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                        q.status === 'Approved' || q.status === 'Converted' ? 'bg-emerald-100 text-emerald-800' :
                        q.status === 'Sent' ? 'bg-blue-100 text-blue-800' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {q.status}
                      </span>
                    </td>
                    <td className="p-4 text-right font-mono font-bold text-slate-950">${q.totalAmount.toFixed(2)}</td>
                    <td className="p-4 text-right space-x-1.5 shrink-0">
                      <button
                        onClick={() => { setViewingQuote(q); setShowViewQuoteModal(true); }}
                        className="p-1 text-slate-400 hover:text-brand-blue-600 rounded-lg hover:bg-slate-100"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleOpenEditQuote(q)}
                        className="p-1 text-slate-400 hover:text-amber-600 rounded-lg hover:bg-slate-100"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteQuote(q.id)}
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
      )}

      {/* ADD / EDIT LEAD MODAL */}
      {showAddLeadModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 overflow-y-auto max-h-[90vh]">
            <div className="flex items-center justify-between border-b border-slate-150 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900">
                {editingLead ? `Modify Lead - ${editingLead.id}` : 'Create New Lead Profile'}
              </h3>
              <button onClick={() => setShowAddLeadModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveLead} className="space-y-4 text-xs">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 space-y-3">
                <h4 className="font-bold text-slate-900 font-mono text-[10px] uppercase">Contact Information</h4>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">First Name</label>
                    <input
                      type="text"
                      required
                      value={leadFirstName}
                      onChange={e => setLeadFirstName(e.target.value)}
                      placeholder="e.g. Liam"
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Last Name</label>
                    <input
                      type="text"
                      required
                      value={leadLastName}
                      onChange={e => setLeadLastName(e.target.value)}
                      placeholder="e.g. Hemsworth"
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Email</label>
                    <input
                      type="email"
                      required
                      value={leadEmail}
                      onChange={e => setLeadEmail(e.target.value)}
                      placeholder="liam@gmail.com"
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Phone</label>
                    <input
                      type="text"
                      required
                      value={leadPhone}
                      onChange={e => setLeadPhone(e.target.value)}
                      placeholder="+61 400 123 456"
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Company / Business Name</label>
                  <input
                    type="text"
                    value={leadCompany}
                    onChange={e => setLeadCompany(e.target.value)}
                    placeholder="Hemsworth Properties"
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Street Address</label>
                    <input
                      type="text"
                      value={leadStreet}
                      onChange={e => setLeadStreet(e.target.value)}
                      placeholder="12 Indooroopilly Rd"
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Suburb</label>
                    <input
                      type="text"
                      value={leadSuburb}
                      onChange={e => setLeadSuburb(e.target.value)}
                      placeholder="Milton"
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 space-y-3">
                <h4 className="font-bold text-slate-900 font-mono text-[10px] uppercase">Lead Details</h4>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Lead Source</label>
                    <select
                      value={leadSource}
                      onChange={e => setLeadSource(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                    >
                      <option value="Website Google">Website Google</option>
                      <option value="Word of Mouth">Word of Mouth</option>
                      <option value="Facebook Campaign">Facebook Campaign</option>
                      <option value="Tradesman Referral">Tradesman Referral</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Interest / Product</label>
                    <select
                      value={leadInterest}
                      onChange={e => setLeadInterest(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-bold text-brand-blue-700"
                    >
                      <option value="Whole House System">Whole House System</option>
                      <option value="Under-Sink Reverse Osmosis">Under-Sink RO Filter</option>
                      <option value="Commercial UV Filtration">Commercial UV Spares</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Referral Code Used</label>
                    <input
                      type="text"
                      value={leadReferralCode}
                      onChange={e => setLeadReferralCode(e.target.value)}
                      placeholder="REF-MILTON"
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Notes / Requirements</label>
                    <input
                      type="text"
                      value={leadNotes}
                      onChange={e => setLeadNotes(e.target.value)}
                      placeholder="Urgent filtration installation required."
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 space-y-3">
                <h4 className="font-bold text-slate-900 font-mono text-[10px] uppercase">Pipeline Settings</h4>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Pipeline Stage</label>
                    <select
                      value={leadStage}
                      onChange={e => setLeadStage(e.target.value as any)}
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-bold"
                    >
                      <option value="New">New</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Quoted">Quoted</option>
                      <option value="Won">Won</option>
                      <option value="Lost">Lost</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Assigned Tradesman</label>
                    <select
                      value={leadAssignedTo}
                      onChange={e => setLeadAssignedTo(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-semibold"
                    >
                      <option value="Ben Plum">Ben Plum (Licensed)</option>
                      <option value="Dave Spark">Dave Spark (Plumber)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Follow-up Date</label>
                    <input
                      type="date"
                      value={leadFollowUpDate}
                      onChange={e => setLeadFollowUpDate(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Follow-up Within</label>
                    <select
                      value={leadFollowUpWithin}
                      onChange={e => setLeadFollowUpWithin(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                    >
                      <option value="24 Hours">24 Hours</option>
                      <option value="3 Days">3 Days</option>
                      <option value="1 Week">1 Week</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddLeadModal(false)}
                  className="px-4 py-2.5 text-slate-500 font-bold hover:bg-slate-50 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold cursor-pointer"
                >
                  Save Lead File
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD / EDIT CUSTOMER MODAL */}
      {showAddCustomerModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 overflow-y-auto max-h-[90vh]">
            <div className="flex items-center justify-between border-b border-slate-150 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900">
                {editingCustomer ? `Edit Customer - ${editingCustomer.id}` : 'Add Customer Profile'}
              </h3>
              <button onClick={() => setShowAddCustomerModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCustomer} className="space-y-4 text-xs">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 space-y-3">
                <h4 className="font-bold text-slate-900 font-mono text-[10px] uppercase">Contact Information</h4>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">First Name</label>
                    <input
                      type="text"
                      required
                      value={custFirstName}
                      onChange={e => setCustFirstName(e.target.value)}
                      placeholder="Liam"
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Last Name</label>
                    <input
                      type="text"
                      required
                      value={custLastName}
                      onChange={e => setCustLastName(e.target.value)}
                      placeholder="Neeson"
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Email</label>
                    <input
                      type="email"
                      required
                      value={custEmail}
                      onChange={e => setCustEmail(e.target.value)}
                      placeholder="neeson@gmail.com"
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Primary Phone</label>
                    <input
                      type="text"
                      required
                      value={custPhonePrimary}
                      onChange={e => setCustPhonePrimary(e.target.value)}
                      placeholder="+61 400 987 654"
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Secondary Phone</label>
                    <input
                      type="text"
                      value={custPhoneSecondary}
                      onChange={e => setCustPhoneSecondary(e.target.value)}
                      placeholder="e.g. +61 7 3000 0000"
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Date of Birth</label>
                    <input
                      type="date"
                      value={custDob}
                      onChange={e => setCustDob(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">GST Number</label>
                    <input
                      type="text"
                      value={custGstNumber}
                      onChange={e => setCustGstNumber(e.target.value)}
                      placeholder="e.g. 51 824 753 556"
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">Company / Business</label>
                    <input
                      type="text"
                      value={custCompany}
                      onChange={e => setCustCompany(e.target.value)}
                      placeholder="Neeson Security Pty Ltd"
                      className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                    />
                  </div>
                </div>
              </div>

              {!editingCustomer && (
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 space-y-3">
                  <h4 className="font-bold text-slate-900 font-mono text-[10px] uppercase">Primary Site Address</h4>
                  
                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2">
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">Street Address</label>
                      <input
                        type="text"
                        value={custStreet}
                        onChange={e => setCustStreet(e.target.value)}
                        placeholder="24 Brisbane Street"
                        className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">Suburb</label>
                      <input
                        type="text"
                        value={custSuburb}
                        onChange={e => setCustSuburb(e.target.value)}
                        placeholder="Milton"
                        className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">Postcode</label>
                      <input
                        type="text"
                        value={custPostcode}
                        onChange={e => setCustPostcode(e.target.value)}
                        placeholder="4064"
                        className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">State</label>
                      <select
                        value={custState}
                        onChange={e => setCustState(e.target.value)}
                        className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                      >
                        <option value="QLD">QLD</option>
                        <option value="NSW">NSW</option>
                        <option value="VIC">VIC</option>
                        <option value="WA">WA</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-end space-x-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddCustomerModal(false)}
                  className="px-4 py-2.5 text-slate-500 font-bold hover:bg-slate-50 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold cursor-pointer"
                >
                  Save Customer Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD / EDIT QUOTE ESTIMATE MODAL */}
      {showAddQuoteModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-150 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900">
                {editingQuote ? `Edit Quote - ${editingQuote.quoteNo}` : 'Create Quote Estimate'}
              </h3>
              <button onClick={() => setShowAddQuoteModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveQuote} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Target Customer</label>
                <select
                  value={quoteCustomerName}
                  onChange={e => setQuoteCustomerName(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-bold"
                >
                  {customers.map(c => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Estimate Amount ($ AUD)</label>
                  <input
                    type="number"
                    required
                    value={quoteAmount}
                    onChange={e => setQuoteAmount(Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-xl p-2.5 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Status</label>
                  <select
                    value={quoteStatus}
                    onChange={e => setQuoteStatus(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-semibold"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Sent">Sent</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Expired">Expired</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Validity Deadline Date</label>
                <input
                  type="date"
                  required
                  value={quoteValidUntil}
                  onChange={e => setQuoteValidUntil(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl p-2.5 font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Line Items / Parts Details</label>
                <textarea
                  value={quoteLineItems}
                  onChange={e => setQuoteLineItems(e.target.value)}
                  placeholder="Parts description, compliance details..."
                  className="w-full border border-slate-200 rounded-xl p-2.5"
                  rows={3}
                />
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddQuoteModal(false)}
                  className="px-4 py-2.5 text-slate-500 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold cursor-pointer"
                >
                  Save Quote
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW DETAILS: LEAD */}
      {showViewLeadModal && viewingLead && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative text-xs">
            <button onClick={() => setShowViewLeadModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700">
              <X className="h-5 w-5" />
            </button>

            <div className="text-center mb-6">
              <div className="mx-auto h-12 w-12 bg-sky-50 text-sky-600 rounded-full flex items-center justify-center mb-2 border border-sky-100">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-black text-slate-900 uppercase font-mono">Lead Folder Profile</h3>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">{viewingLead.id}</p>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Customer Name:</span>
                  <strong className="text-slate-900">{viewingLead.customerName}</strong>
                </div>
                {viewingLead.email && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Email:</span>
                    <strong className="text-slate-800">{viewingLead.email}</strong>
                  </div>
                )}
                {viewingLead.phone && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Phone:</span>
                    <strong className="text-slate-800">{viewingLead.phone}</strong>
                  </div>
                )}
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Product of Interest:</span>
                  <strong className="text-brand-blue-700">{viewingLead.productOfInterest}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Estimated value:</span>
                  <strong className="text-slate-900 font-mono">${viewingLead.estimatedValue}</strong>
                </div>
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  onClick={() => handleOpenEditLead(viewingLead)}
                  className="flex-1 bg-[#0151aa] hover:bg-[#004da1] text-white font-extrabold py-2.5 rounded-xl text-center shadow-sm flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <Edit3 className="h-4 w-4" />
                  <span>Modify Lead File</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW DETAILS: QUOTE */}
      {showViewQuoteModal && viewingQuote && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative text-xs">
            <button onClick={() => setShowViewQuoteModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700">
              <X className="h-5 w-5" />
            </button>

            <div className="text-center mb-6">
              <div className="mx-auto h-12 w-12 bg-sky-50 text-sky-600 rounded-full flex items-center justify-center mb-2 border border-sky-100">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-black text-slate-900 uppercase font-mono">Certified Quote Estimate</h3>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">{viewingQuote.quoteNo}</p>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Client:</span>
                  <strong className="text-slate-900">{viewingQuote.customerName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Valid Until:</span>
                  <strong className="text-slate-900 font-mono">{viewingQuote.validUntil}</strong>
                </div>
              </div>

              <div className="p-3 bg-brand-blue-50/50 rounded-xl border border-brand-blue-100/50 font-semibold text-slate-700">
                Line Items: {quoteLineItems}
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-150">
                <span className="text-slate-400 font-semibold">Total Amount:</span>
                <strong className="text-slate-950 font-mono">${viewingQuote.totalAmount.toFixed(2)} AUD</strong>
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  onClick={() => handleOpenEditQuote(viewingQuote)}
                  className="flex-1 bg-[#0151aa] hover:bg-[#004da1] text-white font-extrabold py-2.5 rounded-xl text-center shadow-sm flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <Edit3 className="h-4 w-4" />
                  <span>Modify Quote File</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADD SITE PROPERTY MODAL */}
      {showPropertyModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl border border-slate-100">
            <h3 className="text-sm font-extrabold text-slate-900 mb-4">Add Site Property to {selectedCustomer?.name}</h3>
            <form onSubmit={handlePropertySubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Street Address</label>
                <input
                  type="text"
                  required
                  value={propAddress}
                  onChange={e => setPropAddress(e.target.value)}
                  placeholder="e.g. 14 Alverstone Street"
                  className="w-full border border-slate-200 rounded-xl p-2.5"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Suburb</label>
                  <input
                    type="text"
                    required
                    value={propSuburb}
                    onChange={e => setPropSuburb(e.target.value)}
                    placeholder="e.g. Toowong"
                    className="w-full border border-slate-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">State</label>
                  <select
                    value={propState}
                    onChange={e => setPropState(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2"
                  >
                    <option value="QLD">QLD</option>
                    <option value="NSW">NSW</option>
                    <option value="VIC">VIC</option>
                    <option value="WA">WA</option>
                    <option value="SA">SA</option>
                    <option value="TAS">TAS</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Postcode</label>
                  <input
                    type="text"
                    required
                    value={propPostcode}
                    onChange={e => setPropPostcode(e.target.value)}
                    placeholder="4066"
                    className="w-full border border-slate-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Property Type</label>
                  <select
                    value={propType}
                    onChange={e => setPropType(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2"
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Industrial">Industrial</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Water purification notes / specifics</label>
                <textarea
                  value={propNotes}
                  onChange={e => setPropNotes(e.target.value)}
                  placeholder="e.g. OXY RICH RO system under primary kitchen sink."
                  className="w-full border border-slate-200 rounded-xl p-2"
                  rows={2}
                />
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowPropertyModal(false)}
                  className="px-4 py-2 text-slate-500 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-brand-blue-600 hover:bg-brand-blue-700 text-white rounded-xl font-bold transition-colors cursor-pointer"
                >
                  Save Property
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
