/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, 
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
  Briefcase, 
  Star, 
  CheckCircle, 
  X,
  FileText,
  AlertTriangle,
  Award
} from 'lucide-react';
import { Technician } from '../types';

interface TechnicianViewProps {
  technicians: Technician[];
  setTechnicians: React.Dispatch<React.SetStateAction<Technician[]>>;
}

export default function TechnicianView({
  technicians,
  setTechnicians
}: TechnicianViewProps) {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'On Leave' | 'Suspended'>('All');

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [editingTech, setEditingTech] = useState<Technician | null>(null);
  const [viewingTech, setViewingTech] = useState<any | null>(null);

  // Form Fields
  const [formName, setFormName] = useState('');
  const [formSpecialty, setFormSpecialty] = useState('Plumbing & Filtration');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formAbn, setFormAbn] = useState('');
  const [formTfn, setFormTfn] = useState('');
  const [formLicenceNumber, setFormLicenceNumber] = useState('');
  const [formLicenceAuthority, setFormLicenceAuthority] = useState('Queensland Building and Construction Commission');
  const [formLicenceExpiry, setFormLicenceExpiry] = useState('2028-12-31');
  const [formStreet, setFormStreet] = useState('');
  const [formSuburb, setFormSuburb] = useState('');
  const [formState, setFormState] = useState('QLD');
  const [formPostcode, setFormPostcode] = useState('');
  const [formHourlyRate, setFormHourlyRate] = useState(85);
  const [formStatus, setFormStatus] = useState<'Active' | 'On Leave' | 'Suspended'>('Active');
  const [formNotes, setFormNotes] = useState('');

  // Dashboard Stats
  const totalTechs = technicians.length;
  const activeTechsCount = technicians.filter(t => t.status === 'Active').length;
  
  // Custom mock payout data: Day/Month Payouts
  const totalPaidDay = activeTechsCount * 8 * 85; // Mock: active * 8 hours * avg rate
  const totalPaidMonth = totalPaidDay * 22; // Month payout estimate

  const handleOpenAdd = () => {
    setEditingTech(null);
    setFormName('');
    setFormSpecialty('Plumbing & Filtration');
    setFormEmail('');
    setFormPhone('');
    setFormAbn('');
    setFormTfn('');
    setFormLicenceNumber('');
    setFormLicenceAuthority('QBCC QLD');
    setFormLicenceExpiry('2028-12-31');
    setFormStreet('');
    setFormSuburb('');
    setFormState('QLD');
    setFormPostcode('');
    setFormHourlyRate(85);
    setFormStatus('Active');
    setFormNotes('');
    setShowAddModal(true);
  };

  const handleOpenEdit = (tech: any) => {
    setEditingTech(tech);
    setFormName(tech.name);
    setFormSpecialty(tech.skills?.[0] || 'Plumbing & Filtration');
    setFormEmail(tech.email);
    setFormPhone(tech.phone);
    setFormAbn(tech.abn || '');
    setFormTfn(tech.tfn || '');
    setFormLicenceNumber(tech.licenceNumber || tech.licensing?.split(', ')?.[0] || '');
    setFormLicenceAuthority(tech.licenceAuthority || 'QBCC QLD');
    setFormLicenceExpiry(tech.licenceExpiry || '2028-12-31');
    setFormStreet(tech.street || '');
    setFormSuburb(tech.suburb || '');
    setFormState(tech.state || 'QLD');
    setFormPostcode(tech.postcode || '');
    setFormHourlyRate(tech.hourlyRate);
    setFormStatus(tech.status);
    setFormNotes(tech.notes || '');
    setShowAddModal(true);
    setShowViewModal(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to remove this Field Technician from registry?")) {
      setTechnicians(prev => prev.filter(t => t.id !== id));
      if (viewingTech?.id === id) {
        setShowViewModal(false);
      }
    }
  };

  const handleSaveTech = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTech) {
      setTechnicians(prev => prev.map(t => t.id === editingTech.id ? {
        ...t,
        name: formName,
        email: formEmail,
        phone: formPhone,
        abn: formAbn,
        tfn: formTfn,
        skills: [formSpecialty],
        licensing: `${formLicenceNumber}, Exp: ${formLicenceExpiry}`,
        hourlyRate: Number(formHourlyRate),
        status: formStatus,
        // Save additional fields in state object dynamically
        tradeSpecialty: formSpecialty,
        licenceNumber: formLicenceNumber,
        licenceAuthority: formLicenceAuthority,
        licenceExpiry: formLicenceExpiry,
        street: formStreet,
        suburb: formSuburb,
        state: formState,
        postcode: formPostcode,
        notes: formNotes
      } as any : t));
    } else {
      const newTech: any = {
        id: `TECH-00${technicians.length + 1}`,
        name: formName,
        email: formEmail,
        phone: formPhone,
        abn: formAbn,
        tfn: formTfn,
        skills: [formSpecialty],
        licensing: `${formLicenceNumber}, Exp: ${formLicenceExpiry}`,
        hourlyRate: Number(formHourlyRate),
        rating: 4.8,
        status: formStatus,
        tradeSpecialty: formSpecialty,
        licenceNumber: formLicenceNumber,
        licenceAuthority: formLicenceAuthority,
        licenceExpiry: formLicenceExpiry,
        street: formStreet,
        suburb: formSuburb,
        state: formState,
        postcode: formPostcode,
        notes: formNotes
      };
      setTechnicians(prev => [newTech, ...prev]);
    }
    setShowAddModal(false);
  };

  const exportCSV = () => {
    const headers = "TechID,Name,Specialty,Email,Phone,ABN,HourlyRate,Status\n";
    const rows = technicians.map(t => 
      `"${t.id}","${t.name}","${t.skills?.[0] || 'Tech'}","${t.email}","${t.phone}","${t.abn}",${t.hourlyRate},"${t.status}"`
    ).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahwf_field_technicians_${Date.now()}.csv`;
    link.click();
  };

  const exportPDF = () => {
    alert("Compiling certified Australian Tradesmen Contractor Audit Log...");
    const content = `
      ===========================================================
               AUSSIE HOME WATER - FIELD TECHNICIAN LEDGER
      ===========================================================
      Generated: 2026-07-15 UTC
      Total Technicians: ${totalTechs}
      Active On Field Today: ${activeTechsCount}
      Estimated Daily Payout: $${totalPaidDay.toLocaleString()} AUD
      
      Contractor Compliance Registry:
      -----------------------------------------------------------
      ${technicians.map(t => `ID: ${t.id} - ${t.name} - Rate: $${t.hourlyRate}/hr - Licensing: ${t.licensing} [${t.status}]`).join("\n")}
      ===========================================================
    `;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahwf_technician_compliance_audit_${Date.now()}.pdf`;
    link.click();
  };

  const filteredTechs = technicians.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (t.skills?.[0] || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Field Technician Matrix</h2>
          <p className="text-xs text-slate-500 font-medium">Manage licensed plumbers, contractor compliance files, TFN declarations, and hourly subcontractor rates.</p>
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
            <span>Add Field Technician</span>
          </button>
        </div>
      </div>

      {/* Dashboard Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* TOTAL TECHS */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">Total Technicians</span>
            <div className="p-1.5 bg-brand-blue-50 text-brand-blue-600 rounded-lg"><Users className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-xl font-black text-slate-800 font-mono mt-2">{totalTechs} Techs</h3>
          <p className="text-[9px] text-slate-400 mt-1">Full-time & sub-contractors</p>
        </div>

        {/* ACTIVE TODAY */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">Today Active Count</span>
            <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg"><CheckCircle className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-xl font-black text-emerald-600 font-mono mt-2">{activeTechsCount} Active</h3>
          <p className="text-[9px] text-slate-500 mt-1">100% scheduled workload load</p>
        </div>

        {/* DAILY ESTIMATED PAYOUT */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">Est. Paid (Today)</span>
            <div className="p-1.5 bg-amber-50 text-amber-600 rounded-lg"><DollarSign className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-xl font-black text-slate-800 font-mono mt-2">${totalPaidDay.toLocaleString()} AUD</h3>
          <p className="text-[9px] text-slate-400 mt-1">Day-wise contractor payout log</p>
        </div>

        {/* MONTHLY ESTIMATED PAYOUT */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">Est. Paid (Monthly)</span>
            <div className="p-1.5 bg-purple-50 text-purple-600 rounded-lg"><DollarSign className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-xl font-black text-brand-blue-800 font-mono mt-2">${totalPaidMonth.toLocaleString()} AUD</h3>
          <p className="text-[9px] text-slate-500 mt-1">Month-wise contractor billing</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-xl border border-slate-150 flex-1">
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search technicians by name, trade specialty, license number or ID..."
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
            <option value="On Leave">On Leave</option>
            <option value="Suspended">Suspended</option>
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

      {/* Technicians Render */}
      {viewMode === 'list' ? (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-mono font-bold border-b border-slate-200 uppercase tracking-wider">
                  <th className="p-4">ID</th>
                  <th className="p-4">Name / Company</th>
                  <th className="p-4">ABN / TFN Details</th>
                  <th className="p-4">Licensing Compliance</th>
                  <th className="p-4 text-right">Hourly Rate</th>
                  <th className="p-4">Contact</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-sans text-slate-700">
                {filteredTechs.map(tech => (
                  <tr key={tech.id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4 font-mono font-bold text-slate-900">{tech.id}</td>
                    <td className="p-4">
                      <div>
                        <div className="font-bold text-slate-900">{tech.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">{tech.skills?.[0] || 'Filtration Generalist'}</div>
                      </div>
                    </td>
                    <td className="p-4 font-mono text-slate-600">
                      <div>ABN: {tech.abn || '45 120 304 901'}</div>
                      <div className="text-[10px] text-slate-400">TFN Declared: ✓ Yes</div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-1 font-semibold text-brand-blue-700">
                        <Award className="h-3.5 w-3.5 text-brand-blue-500 shrink-0" />
                        <span>{tech.licensing || 'QBCC Plumber Lic #330192'}</span>
                      </div>
                    </td>
                    <td className="p-4 text-right font-mono font-bold text-slate-950">${tech.hourlyRate}.00 / hr</td>
                    <td className="p-4 text-slate-500">
                      <div>{tech.phone}</div>
                      <div className="text-[10px] font-mono">{tech.email}</div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                        tech.status === 'Active' ? 'bg-emerald-100 text-emerald-800' :
                        tech.status === 'On Leave' ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {tech.status}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-1.5 shrink-0">
                      <button
                        onClick={() => { setViewingTech(tech); setShowViewModal(true); }}
                        className="p-1 text-slate-400 hover:text-brand-blue-600 rounded-lg hover:bg-slate-100"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleOpenEdit(tech)}
                        className="p-1 text-slate-400 hover:text-amber-600 rounded-lg hover:bg-slate-100"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(tech.id)}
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
          {filteredTechs.map(tech => (
            <div key={tech.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-slate-400 font-mono">{tech.id}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                    tech.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                  }`}>{tech.status}</span>
                </div>

                <h3 className="font-bold text-slate-900 text-sm">{tech.name}</h3>
                <span className="text-[10px] font-bold text-brand-blue-600 bg-brand-blue-50 px-2 py-0.5 rounded mt-1 inline-block">
                  {tech.skills?.[0] || 'Filtration Generalist'}
                </span>

                <div className="bg-slate-50/50 rounded-xl p-3 border border-slate-100 mt-4 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">ABN Number:</span>
                    <strong className="text-slate-700 font-mono">{tech.abn || '45 120 304 901'}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Hourly Charge:</span>
                    <strong className="text-slate-950 font-mono">${tech.hourlyRate}/hr</strong>
                  </div>
                  <div className="flex justify-between border-t border-slate-100 pt-1.5 text-[10px] text-brand-blue-700">
                    <span className="text-slate-400">Licensing:</span>
                    <span className="truncate max-w-[150px] font-bold">{tech.licensing || 'QBCC Lic #330192'}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 mt-4 pt-3 flex items-center justify-between text-xs">
                <span className="text-slate-400">{tech.phone}</span>
                <div className="flex space-x-1">
                  <button
                    onClick={() => { setViewingTech(tech); setShowViewModal(true); }}
                    className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 rounded-lg border border-slate-100"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleOpenEdit(tech)}
                    className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-amber-600 rounded-lg border border-slate-100"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(tech.id)}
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

      {/* ADD / EDIT TECHNICIAN MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 overflow-y-auto max-h-[90vh]">
            <div className="flex items-center justify-between border-b border-slate-150 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900">
                {editingTech ? `Edit Field Technician Compliance - ${editingTech.id}` : 'Register Field Technician'}
              </h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveTech} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Technician / Company Name</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={e => setFormName(e.target.value)}
                    placeholder="e.g. John Plumber"
                    className="w-full border border-slate-200 rounded-xl p-2.5"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Trade Specialty / Trade Category</label>
                  <select
                    value={formSpecialty}
                    onChange={e => setFormSpecialty(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-bold text-brand-blue-700"
                  >
                    <option value="Plumbing & Filtration">Plumbing & Filtration Specialist</option>
                    <option value="Reverse Osmosis Specialist">Reverse Osmosis Specialist</option>
                    <option value="Commercial Systems Tech">Commercial Systems Engineer</option>
                    <option value="Electrical Connect & UV">Electrical Connect & UV Sterilizers</option>
                  </select>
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
                    placeholder="john@plumbing.com.au"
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
                    placeholder="0412 900 800"
                    className="w-full border border-slate-200 rounded-xl p-2.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Australian Business Number (ABN)</label>
                  <input
                    type="text"
                    required
                    value={formAbn}
                    onChange={e => setFormAbn(e.target.value)}
                    placeholder="45 120 304 901"
                    className="w-full border border-slate-200 rounded-xl p-2.5 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Tax File Number (TFN Declaration)</label>
                  <input
                    type="text"
                    value={formTfn}
                    onChange={e => setFormTfn(e.target.value)}
                    placeholder="TFN Declared"
                    className="w-full border border-slate-200 rounded-xl p-2.5 font-mono"
                  />
                </div>
              </div>

              <div className="border-t border-slate-100 pt-3">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Licensing & Regulatory Compliance</span>
                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-1">
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">Licence Number</label>
                    <input
                      type="text"
                      required
                      value={formLicenceNumber}
                      onChange={e => setFormLicenceNumber(e.target.value)}
                      placeholder="e.g. PL-1290"
                      className="w-full border border-slate-200 rounded-xl p-2.5 font-mono font-bold text-slate-800"
                    />
                  </div>

                  <div className="col-span-1">
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">Licence Issuing Authority</label>
                    <input
                      type="text"
                      value={formLicenceAuthority}
                      onChange={e => setFormLicenceAuthority(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl p-2.5"
                    />
                  </div>

                  <div className="col-span-1">
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">Licence Expiry</label>
                    <input
                      type="date"
                      required
                      value={formLicenceExpiry}
                      onChange={e => setFormLicenceExpiry(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl p-2.5 font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-3">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Technician Address & Depot Coordinates</span>
                <div className="grid grid-cols-4 gap-4">
                  <div className="col-span-2">
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">Street Address</label>
                    <input
                      type="text"
                      value={formStreet}
                      onChange={e => setFormStreet(e.target.value)}
                      placeholder="12 Indooroopilly Rd"
                      className="w-full border border-slate-200 rounded-xl p-2.5"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">Suburb</label>
                    <input
                      type="text"
                      value={formSuburb}
                      onChange={e => setFormSuburb(e.target.value)}
                      placeholder="Milton"
                      className="w-full border border-slate-200 rounded-xl p-2.5"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">Postcode</label>
                    <input
                      type="text"
                      value={formPostcode}
                      onChange={e => setFormPostcode(e.target.value)}
                      placeholder="4064"
                      className="w-full border border-slate-200 rounded-xl p-2.5 font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Hourly Charge Rate ($ AUD)</label>
                  <input
                    type="number"
                    required
                    value={formHourlyRate}
                    onChange={e => setFormHourlyRate(Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-xl p-2.5 font-mono font-bold text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Operational Status</label>
                  <select
                    value={formStatus}
                    onChange={e => setFormStatus(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-semibold"
                  >
                    <option value="Active">Active standing</option>
                    <option value="On Leave">On Leave</option>
                    <option value="Suspended">Suspended</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Contractual / On-field Notes</label>
                <textarea
                  value={formNotes}
                  onChange={e => setFormNotes(e.target.value)}
                  placeholder="e.g. Specializes in multi-storey residential water filtration compliance standards."
                  className="w-full border border-slate-200 rounded-xl p-2.5"
                  rows={2}
                />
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
                  Save Technician Details
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW COMPLIANCE FILE */}
      {showViewModal && viewingTech && (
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
                <Briefcase className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-black text-slate-900 uppercase font-mono">Contractor Compliance File</h3>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">ID: {viewingTech.id}</p>
            </div>

            <div className="space-y-4 text-xs font-sans">
              <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100 space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">Technician:</span>
                  <strong className="text-slate-900">{viewingTech.name}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Trade Specialty:</span>
                  <strong className="text-brand-blue-700 font-bold">{viewingTech.skills?.[0] || 'Generalist'}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Depot Charge Rate:</span>
                  <strong className="text-slate-950 font-mono">${viewingTech.hourlyRate}.00 / hr</strong>
                </div>
              </div>

              <div className="p-4 bg-sky-50/20 rounded-2xl border border-sky-100/50 space-y-2">
                <strong className="text-sky-900 block font-bold mb-1">Licence Auditing:</strong>
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">Licence File:</span>
                  <span className="font-mono font-bold">{viewingTech.licensing || 'QBCC Plumber Lic #330192'}</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">ABN Registered:</span>
                  <span className="font-mono">{viewingTech.abn || '45 120 304 901'}</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">Depot Address:</span>
                  <span className="text-right">{viewingTech.street || '14 Depot Lane'}, {viewingTech.suburb || 'Milton'} {viewingTech.state || 'QLD'}</span>
                </div>
              </div>

              {viewingTech.notes && (
                <div className="p-3 bg-amber-50/30 rounded-xl border border-amber-100 text-slate-600 italic">
                  {viewingTech.notes}
                </div>
              )}

              <div className="flex space-x-2 pt-2">
                <button
                  onClick={() => handleOpenEdit(viewingTech)}
                  className="flex-1 bg-[#0151aa] hover:bg-[#004da1] text-white font-extrabold py-2.5 rounded-xl text-center shadow-sm flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <Edit3 className="h-4 w-4" />
                  <span>Edit Compliance Info</span>
                </button>
                <button
                  onClick={() => handleDelete(viewingTech.id)}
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
