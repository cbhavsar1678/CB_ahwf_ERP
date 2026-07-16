/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Inbox, 
  Plus, 
  Download, 
  Search, 
  Trash2, 
  Edit3, 
  Eye, 
  Grid, 
  List, 
  Calendar, 
  MessageSquare, 
  Tag, 
  Clock, 
  CheckCircle2, 
  X,
  FileText,
  User,
  ShieldAlert
} from 'lucide-react';
import { Inquiry } from '../types';

interface InquiryViewProps {
  inquiries: Inquiry[];
  setInquiries: React.Dispatch<React.SetStateAction<Inquiry[]>>;
}

export default function InquiryView({
  inquiries,
  setInquiries
}: InquiryViewProps) {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'New' | 'In Progress' | 'Converted' | 'Closed'>('All');
  const [sourceFilter, setSourceFilter] = useState<string>('All');

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [editingInquiry, setEditingInquiry] = useState<Inquiry | null>(null);
  const [viewingInquiry, setViewingInquiry] = useState<Inquiry | null>(null);

  // Form Fields
  const [formFirstName, setFormFirstName] = useState('');
  const [formLastName, setFormLastName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formAddress, setFormAddress] = useState('');
  const [formSubject, setFormSubject] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formSource, setFormSource] = useState('Website Form');
  const [formStatus, setFormStatus] = useState<'New' | 'In Progress' | 'Converted' | 'Closed'>('New');
  const [formInterest, setFormInterest] = useState('Whole House System');

  // Dashboard Metrics
  const totalInquiries = inquiries.length;
  const newInquiries = inquiries.filter(i => i.status === 'New').length;
  const activeInquiries = inquiries.filter(i => i.status === 'In Progress').length;
  const convertedCount = inquiries.filter(i => i.status === 'Converted').length;

  const handleOpenAdd = () => {
    setEditingInquiry(null);
    setFormFirstName('');
    setFormLastName('');
    setFormEmail('');
    setFormPhone('');
    setFormAddress('');
    setFormSubject('Requesting quote for reverse osmosis installation');
    setFormMessage('');
    setFormSource('Website Form');
    setFormStatus('New');
    setFormInterest('RO Under Sink');
    setShowAddModal(true);
  };

  const handleOpenEdit = (inq: Inquiry) => {
    setEditingInquiry(inq);
    const names = inq.customerName.split(' ');
    setFormFirstName(names[0] || '');
    setFormLastName(names.slice(1).join(' ') || '');
    setFormEmail(inq.email);
    setFormPhone(inq.phone);
    setFormAddress(inq.address || '');
    setFormSubject(inq.subject);
    setFormMessage(inq.message);
    setFormSource(inq.source);
    setFormStatus(inq.status);
    setFormInterest(inq.serviceInterest || 'Whole House System');
    setShowAddModal(true);
    setShowViewModal(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to remove this Inquiry record?")) {
      setInquiries(prev => prev.filter(i => i.id !== id));
      if (viewingInquiry?.id === id) {
        setShowViewModal(false);
      }
    }
  };

  const handleSaveInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const fullName = `${formFirstName} ${formLastName}`.trim();

    if (editingInquiry) {
      setInquiries(prev => prev.map(i => i.id === editingInquiry.id ? {
        ...i,
        customerName: fullName,
        email: formEmail,
        phone: formPhone,
        address: formAddress,
        subject: formSubject,
        message: formMessage,
        source: formSource,
        status: formStatus,
        serviceInterest: formInterest
      } : i));
    } else {
      const newInq: Inquiry = {
        id: `INQ-${Date.now().toString().slice(-4)}`,
        name: fullName,
        customerName: fullName,
        email: formEmail,
        phone: formPhone,
        address: formAddress,
        subject: formSubject,
        message: formMessage,
        source: formSource,
        status: formStatus,
        createdAt: '2026-07-15',
        serviceInterest: formInterest
      };
      setInquiries(prev => [newInq, ...prev]);
    }
    setShowAddModal(false);
  };

  const exportCSV = () => {
    const headers = "InquiryID,CustomerName,Email,Phone,Subject,Source,Status,Interest\n";
    const rows = inquiries.map(i => 
      `"${i.id}","${i.customerName}","${i.email}","${i.phone}","${i.subject}","${i.source}","${i.status}","${i.serviceInterest || 'N/A'}"`
    ).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahwf_inquiries_${Date.now()}.csv`;
    link.click();
  };

  const exportPDF = () => {
    alert("Creating Certified Inbound Inquiries Audit Report...");
    const content = `
      ===========================================================
               AUSSIE HOME WATER - LEAD INQUIRIES REGISTER
      ===========================================================
      Generated: 2026-07-15 UTC
      Total Active Inbound: ${totalInquiries} Records
      Unassigned New: ${newInquiries} Leads
      
      Audited Inquiries:
      -----------------------------------------------------------
      ${inquiries.map(i => `ID: ${i.id} - ${i.customerName} - Interest: ${i.serviceInterest || 'Filtration'} - Source: ${i.source} [${i.status}]`).join("\n")}
      ===========================================================
    `;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahwf_inbound_inquiries_${Date.now()}.pdf`;
    link.click();
  };

  const filteredInquiries = inquiries.filter(i => {
    const matchesSearch = i.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          i.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          i.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || i.status === statusFilter;
    const matchesSource = sourceFilter === 'All' || i.source === sourceFilter;
    return matchesSearch && matchesStatus && matchesSource;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Customer Inquiries Register</h2>
          <p className="text-xs text-slate-500 font-medium">Review unassigned web forms, booking inquiries, phone-in queries, and direct customer requests.</p>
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
            <span>Add Inquiry</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* TOTAL INQUIRIES */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">Total Inquiries</span>
            <div className="p-1.5 bg-brand-blue-50 text-brand-blue-600 rounded-lg"><Inbox className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-xl font-black text-slate-800 font-mono mt-2">{totalInquiries} Records</h3>
          <p className="text-[9px] text-slate-400 mt-1">Inbound funnel</p>
        </div>

        {/* NEW UNASSIGNED */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">New Incoming</span>
            <div className="p-1.5 bg-amber-50 text-amber-600 rounded-lg"><Clock className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-xl font-black text-amber-600 font-mono mt-2">{newInquiries} Pending</h3>
          <p className="text-[9px] text-slate-500 mt-1">Awaiting triage & response</p>
        </div>

        {/* IN PROGRESS */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">In Progress</span>
            <div className="p-1.5 bg-sky-50 text-sky-600 rounded-lg"><MessageSquare className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-xl font-black text-slate-800 font-mono mt-2">{activeInquiries} Active</h3>
          <p className="text-[9px] text-emerald-500 font-bold mt-1">Sales reps followups</p>
        </div>

        {/* CONVERTED TO CRM */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">Converted Ratio</span>
            <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg"><CheckCircle2 className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-xl font-black text-emerald-600 font-mono mt-2">{convertedCount} Leads</h3>
          <p className="text-[9px] text-slate-400 mt-1">Successfully promoted to client</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-xl border border-slate-150 flex-1">
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search inquiry by Customer name, message subject or ID..."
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
            <option value="New">New Unresolved</option>
            <option value="In Progress">In Progress</option>
            <option value="Converted">Converted to Leads</option>
            <option value="Closed">Closed / Archived</option>
          </select>

          <select
            value={sourceFilter}
            onChange={e => setSourceFilter(e.target.value)}
            className="border border-slate-200 bg-white rounded-xl p-2.5 font-bold text-slate-600 cursor-pointer"
          >
            <option value="All">All Sources</option>
            <option value="Website Form">Website Form</option>
            <option value="Phone Call">Phone Call</option>
            <option value="Google Local Maps">Google Local Maps</option>
            <option value="Facebook Leads">Facebook Campaign</option>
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

      {/* Grid or List list */}
      {viewMode === 'list' ? (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-mono font-bold border-b border-slate-200 uppercase tracking-wider">
                  <th className="p-4">Inquiry ID</th>
                  <th className="p-4">Prospect Client</th>
                  <th className="p-4">Service Interest</th>
                  <th className="p-4">Message / Requirements</th>
                  <th className="p-4">Source</th>
                  <th className="p-4">Created</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-sans text-slate-700">
                {filteredInquiries.map(inq => (
                  <tr key={inq.id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4 font-mono font-bold text-slate-900">{inq.id}</td>
                    <td className="p-4">
                      <div className="font-bold text-slate-900">{inq.customerName}</div>
                      <div className="text-[10px] text-slate-400">{inq.phone}</div>
                    </td>
                    <td className="p-4 font-semibold text-brand-blue-600">{inq.serviceInterest || 'Undecided'}</td>
                    <td className="p-4 font-medium text-slate-500 max-w-[280px] truncate">{inq.subject}</td>
                    <td className="p-4">
                      <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-mono text-[9px] font-bold">
                        {inq.source}
                      </span>
                    </td>
                    <td className="p-4 font-mono text-slate-400">{inq.createdAt}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                        inq.status === 'New' ? 'bg-amber-100 text-amber-800 animate-pulse' :
                        inq.status === 'In Progress' ? 'bg-sky-100 text-sky-800' :
                        inq.status === 'Converted' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {inq.status}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-1.5 shrink-0">
                      <button
                        onClick={() => { setViewingInquiry(inq); setShowViewModal(true); }}
                        className="p-1 text-slate-400 hover:text-brand-blue-600 rounded-lg hover:bg-slate-100"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleOpenEdit(inq)}
                        className="p-1 text-slate-400 hover:text-amber-600 rounded-lg hover:bg-slate-100"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(inq.id)}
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
        /* GRID VIEW */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredInquiries.map(inq => (
            <div key={inq.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-slate-400 font-mono">{inq.id}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                    inq.status === 'New' ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-600'
                  }`}>{inq.status}</span>
                </div>

                <h3 className="font-bold text-slate-900 text-sm">{inq.customerName}</h3>
                <span className="text-[10px] font-bold text-brand-blue-600 bg-brand-blue-50 px-2 py-0.5 rounded mt-1 inline-block">
                  {inq.serviceInterest || 'Whole House Filtration'}
                </span>

                <div className="bg-slate-50/50 rounded-xl p-3 border border-slate-100 mt-4 text-xs font-mono">
                  <div className="text-slate-600 font-sans line-clamp-2 italic">"{inq.subject}"</div>
                  <div className="flex justify-between border-t border-slate-100 pt-1.5 mt-2 text-[10px]">
                    <span className="text-slate-400 font-sans">Source:</span>
                    <span className="font-bold text-slate-700">{inq.source}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 mt-4 pt-3 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-sans">{inq.createdAt}</span>
                <div className="flex space-x-1">
                  <button
                    onClick={() => { setViewingInquiry(inq); setShowViewModal(true); }}
                    className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 rounded-lg border border-slate-100"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleOpenEdit(inq)}
                    className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-amber-600 rounded-lg border border-slate-100"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(inq.id)}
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

      {/* ADD / EDIT INQUIRY MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-150 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900">
                {editingInquiry ? `Modify Inquiry File - ${editingInquiry.id}` : 'Log Inbound Call Inquiry'}
              </h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveInquiry} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">First Name</label>
                  <input
                    type="text"
                    required
                    value={formFirstName}
                    onChange={e => setFormFirstName(e.target.value)}
                    placeholder="e.g. Liam"
                    className="w-full border border-slate-200 rounded-xl p-2.5"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Last Name</label>
                  <input
                    type="text"
                    required
                    value={formLastName}
                    onChange={e => setFormLastName(e.target.value)}
                    placeholder="e.g. Thompson"
                    className="w-full border border-slate-200 rounded-xl p-2.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formEmail}
                    onChange={e => setFormEmail(e.target.value)}
                    placeholder="liam@gmail.com"
                    className="w-full border border-slate-200 rounded-xl p-2.5"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Primary Phone Contact</label>
                  <input
                    type="text"
                    required
                    value={formPhone}
                    onChange={e => setFormPhone(e.target.value)}
                    placeholder="0412 300 400"
                    className="w-full border border-slate-200 rounded-xl p-2.5"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Street Address</label>
                <input
                  type="text"
                  value={formAddress}
                  onChange={e => setFormAddress(e.target.value)}
                  placeholder="24 Brisbane Street, Toowong QLD"
                  className="w-full border border-slate-200 rounded-xl p-2.5"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">System / Product Interest</label>
                  <select
                    value={formInterest}
                    onChange={e => setFormInterest(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-bold text-brand-blue-700"
                  >
                    <option value="Whole House System">Whole House System (PureFlow Ultimate)</option>
                    <option value="RO Under Sink">Reverse Osmosis Under-Sink (PureFlow RO)</option>
                    <option value="Commercial System">Commercial Scale Installation</option>
                    <option value="Maintenance Plan">Annual Cartridge Replacement Agreement</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Lead Attribution Source</label>
                  <select
                    value={formSource}
                    onChange={e => setFormSource(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-semibold text-slate-700"
                  >
                    <option value="Website Form">Website Inbound Form</option>
                    <option value="Phone Call">Direct Phone Call Inbound</option>
                    <option value="Google Local Maps">Google Local SEO Maps</option>
                    <option value="Facebook Leads">Facebook Paid Campaign</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Subject / Summary</label>
                <input
                  type="text"
                  required
                  value={formSubject}
                  onChange={e => setFormSubject(e.target.value)}
                  placeholder="e.g. Demanding urgent quote for whole-house triple sediment filters"
                  className="w-full border border-slate-200 rounded-xl p-2.5 font-semibold text-slate-800"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Detailed Message / Customer Requirements</label>
                <textarea
                  value={formMessage}
                  onChange={e => setFormMessage(e.target.value)}
                  placeholder="e.g. Client mentioned they have high bore water mineral contamination and needs a customized iron removal media pre-filter."
                  className="w-full border border-slate-200 rounded-xl p-2.5"
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Triage Status</label>
                <select
                  value={formStatus}
                  onChange={e => setFormStatus(e.target.value as any)}
                  className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-bold"
                >
                  <option value="New">New Unresolved</option>
                  <option value="In Progress">In Progress (Callback Scheduled)</option>
                  <option value="Converted">Converted to Lead Account</option>
                  <option value="Closed">Closed / Disqualified</option>
                </select>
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
                  Save Inquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW INQUIRY MODAL */}
      {showViewModal && viewingInquiry && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative">
            <button
              onClick={() => setShowViewModal(false)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-center mb-6">
              <div className="mx-auto h-12 w-12 bg-indigo-50 text-[#0151aa] rounded-full flex items-center justify-center mb-2 border border-indigo-100">
                <Inbox className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-black text-slate-900 uppercase font-mono">Inbound Query Ticket</h3>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">Reference: {viewingInquiry.id}</p>
            </div>

            <div className="space-y-4 text-xs font-sans">
              <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100 space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">Prospect:</span>
                  <strong className="text-slate-900">{viewingInquiry.customerName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Phone:</span>
                  <strong className="text-slate-900 font-mono">{viewingInquiry.phone}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Interest:</span>
                  <strong className="text-brand-blue-700 font-bold">{viewingInquiry.serviceInterest || 'Filtration'}</strong>
                </div>
              </div>

              <div className="p-4 bg-amber-50/20 rounded-2xl border border-amber-100/50 space-y-2">
                <strong className="text-amber-800 font-bold block mb-1">Subject of Request:</strong>
                <p className="text-slate-700 leading-relaxed font-semibold">"{viewingInquiry.subject}"</p>
                {viewingInquiry.message && (
                  <p className="text-slate-500 italic mt-2 leading-relaxed border-t border-amber-100 pt-2">"{viewingInquiry.message}"</p>
                )}
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-150">
                <span className="text-slate-400">Attribution Source:</span>
                <span className="bg-slate-200 text-slate-800 px-2 py-0.5 rounded font-bold uppercase text-[9px] font-mono">
                  {viewingInquiry.source}
                </span>
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  onClick={() => handleOpenEdit(viewingInquiry)}
                  className="flex-1 bg-[#0151aa] hover:bg-[#004da1] text-white font-extrabold py-2.5 rounded-xl text-center shadow-sm flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <Edit3 className="h-4 w-4" />
                  <span>Triage Inquiry</span>
                </button>
                <button
                  onClick={() => handleDelete(viewingInquiry.id)}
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
