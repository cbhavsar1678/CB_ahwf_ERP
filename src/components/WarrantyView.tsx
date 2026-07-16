/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Plus, 
  Download, 
  Search, 
  Trash2, 
  Edit3, 
  Eye, 
  Grid, 
  List, 
  Calendar, 
  Award, 
  Clock, 
  AlertTriangle, 
  X,
  FileText
} from 'lucide-react';
import { Warranty, Job } from '../types';

interface WarrantyViewProps {
  warranties: Warranty[];
  setWarranties: React.Dispatch<React.SetStateAction<Warranty[]>>;
  jobs: Job[];
}

export default function WarrantyView({
  warranties,
  setWarranties,
  jobs
}: WarrantyViewProps) {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Expired' | 'Voided'>('All');

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [editingWarranty, setEditingWarranty] = useState<Warranty | null>(null);
  const [viewingWarranty, setViewingWarranty] = useState<Warranty | null>(null);

  // Form Fields
  const [formJobId, setFormJobId] = useState('');
  const [formProductName, setFormProductName] = useState('Whole House Triple Sediment System');
  const [formSerialNumber, setFormSerialNumber] = useState('');
  const [formStartDate, setFormStartDate] = useState('2026-07-15');
  const [formExpiryDate, setFormExpiryDate] = useState('2027-07-15');
  const [formStatus, setFormStatus] = useState<'Active' | 'Expired' | 'Voided'>('Active');

  // Calculate Expiry Date from Duration selection (helper)
  const handleStartDateAndDurationChange = (start: string, durationMonths: number) => {
    setFormStartDate(start);
    try {
      const parsed = new Date(start);
      if (!isNaN(parsed.getTime())) {
        parsed.setMonth(parsed.getMonth() + Number(durationMonths));
        const yyyy = parsed.getFullYear();
        const mm = String(parsed.getMonth() + 1).padStart(2, '0');
        const dd = String(parsed.getDate()).padStart(2, '0');
        setFormExpiryDate(`${yyyy}-${mm}-${dd}`);
      }
    } catch (e) {
      // safe fallback
    }
  };

  // Dashboard calculations
  const totalCount = warranties.length;
  const activeCount = warranties.filter(w => w.status === 'Active').length;
  const expiredCount = warranties.filter(w => w.status === 'Expired').length;
  
  // Custom: Expiring soon (e.g., expiring in 2026 or 2027-01)
  const expiringSoonCount = warranties.filter(w => w.status === 'Active' && w.expiryDate.startsWith('2026')).length;

  const handleOpenAdd = () => {
    setEditingWarranty(null);
    if (jobs.length > 0) {
      setFormJobId(jobs[0].id);
      setFormSerialNumber(`SN-${jobs[0].jobNo}-${Date.now().toString().slice(-4)}`);
    } else {
      setFormJobId('');
      setFormSerialNumber(`SN-GEN-${Date.now().toString().slice(-4)}`);
    }
    setFormProductName('Whole House Triple Sediment System');
    setFormStartDate('2026-07-15');
    setFormExpiryDate('2027-07-15');
    setFormStatus('Active');
    setShowAddModal(true);
  };

  const handleOpenEdit = (w: Warranty) => {
    setEditingWarranty(w);
    setFormJobId(w.jobId);
    setFormProductName(w.productName);
    setFormSerialNumber(w.serialNumber);
    setFormStartDate(w.startDate);
    setFormExpiryDate(w.expiryDate);
    setFormStatus(w.status);
    setShowAddModal(true);
    setShowViewModal(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this warranty record?")) {
      setWarranties(prev => prev.filter(w => w.id !== id));
      if (viewingWarranty?.id === id) {
        setShowViewModal(false);
      }
    }
  };

  const handleSaveWarranty = (e: React.FormEvent) => {
    e.preventDefault();
    const job = jobs.find(j => j.id === formJobId);
    const customerName = job ? job.customerName : 'Walk-in Client';
    const jobNo = job ? job.jobNo : 'JOB-MANUAL';

    if (editingWarranty) {
      setWarranties(prev => prev.map(w => w.id === editingWarranty.id ? {
        ...w,
        jobId: formJobId,
        jobNo,
        customerName,
        productName: formProductName,
        serialNumber: formSerialNumber,
        startDate: formStartDate,
        expiryDate: formExpiryDate,
        status: formStatus
      } : w));
    } else {
      const newWarranty: Warranty = {
        id: `WARR-${Date.now().toString().slice(-4)}`,
        jobId: formJobId,
        jobNo,
        customerName,
        productName: formProductName,
        serialNumber: formSerialNumber,
        startDate: formStartDate,
        expiryDate: formExpiryDate,
        status: formStatus
      };
      setWarranties(prev => [newWarranty, ...prev]);
    }
    setShowAddModal(false);
  };

  const exportCSV = () => {
    const headers = "WarrantyID,JobNo,CustomerName,ProductName,SerialNumber,StartDate,ExpiryDate,Status\n";
    const rows = warranties.map(w => 
      `"${w.id}","${w.jobNo}","${w.customerName}","${w.productName}","${w.serialNumber}","${w.startDate}","${w.expiryDate}","${w.status}"`
    ).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahwf_warranties_${Date.now()}.csv`;
    link.click();
  };

  const exportPDF = () => {
    alert("Compiling certified Australian Consumer Law Product Warranty Ledger...");
    const content = `
      ===========================================================
               AUSSIE HOME WATER - COMPLIANCE WARRANTY DIRECTORY
      ===========================================================
      Generated: 2026-07-15 UTC
      Active Covered Accounts: ${activeCount} Products
      
      Compliance Warranties Ledger:
      -----------------------------------------------------------
      ${warranties.map(w => `ID: ${w.id} - ${w.customerName} - ${w.productName} - SN: ${w.serialNumber} - Expiry: ${w.expiryDate} [${w.status}]`).join("\n")}
      ===========================================================
    `;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahwf_warranty_directory_${Date.now()}.pdf`;
    link.click();
  };

  const filteredWarranties = warranties.filter(w => {
    const matchesSearch = w.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          w.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          w.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          w.serialNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || w.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">System Warranty Ledger</h2>
          <p className="text-xs text-slate-500 font-medium">Register consumer filtration system serial numbers, track warranty claims, and audit ACL compliance dates.</p>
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
            <span>Add New Warranty</span>
          </button>
        </div>
      </div>

      {/* Dashboard metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* ACTIVE */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">Active Covered</span>
            <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg"><ShieldCheck className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-xl font-black text-slate-800 font-mono mt-2">{activeCount} Systems</h3>
          <p className="text-[9px] text-slate-400 mt-1">Total registry: {totalCount} systems</p>
        </div>

        {/* EXPIRING SOON */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">Expiring soon</span>
            <div className="p-1.5 bg-amber-50 text-amber-600 rounded-lg"><Clock className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-xl font-black text-slate-800 font-mono mt-2">{expiringSoonCount} Systems</h3>
          <p className="text-[9px] text-slate-500 mt-1">Cartridge upgrades scheduled</p>
        </div>

        {/* EXPIRED */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">Expired ACL</span>
            <div className="p-1.5 bg-slate-50 text-slate-600 rounded-lg"><Award className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-xl font-black text-slate-800 font-mono mt-2">{expiredCount} Accounts</h3>
          <p className="text-[9px] text-slate-400 mt-1">Out of manufacturer support</p>
        </div>

        {/* OPEN COMPLIANCE CLAIMS */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">Open claims</span>
            <div className="p-1.5 bg-rose-50 text-rose-600 rounded-lg"><AlertTriangle className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-xl font-black text-brand-blue-700 font-mono mt-2">0 Claims</h3>
          <p className="text-[9px] text-emerald-500 font-bold mt-1">100% Client Satisfaction</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-xl border border-slate-150 flex-1">
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search warranties by Customer, product name, serial number or ID..."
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
            <option value="Active">Active Warranty</option>
            <option value="Expired">Expired</option>
            <option value="Voided">Voided</option>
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
                  <th className="p-4">Warranty ID</th>
                  <th className="p-4">Customer Account</th>
                  <th className="p-4">Product Name</th>
                  <th className="p-4">Serial Number</th>
                  <th className="p-4">Commenced Date</th>
                  <th className="p-4">Expiry Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-sans text-slate-700">
                {filteredWarranties.map(w => (
                  <tr key={w.id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4 font-mono font-bold text-slate-900">{w.id}</td>
                    <td className="p-4 font-bold text-slate-900">{w.customerName}</td>
                    <td className="p-4 font-semibold text-brand-blue-600">{w.productName}</td>
                    <td className="p-4 font-mono text-slate-500">{w.serialNumber}</td>
                    <td className="p-4 font-mono">{w.startDate}</td>
                    <td className="p-4 font-mono font-bold text-amber-600 flex items-center space-x-1 mt-3">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{w.expiryDate}</span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                        w.status === 'Active' ? 'bg-emerald-100 text-emerald-800' :
                        w.status === 'Expired' ? 'bg-slate-200 text-slate-600' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {w.status}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-1.5 shrink-0">
                      <button
                        onClick={() => { setViewingWarranty(w); setShowViewModal(true); }}
                        className="p-1 text-slate-400 hover:text-brand-blue-600 rounded-lg hover:bg-slate-100"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleOpenEdit(w)}
                        className="p-1 text-slate-400 hover:text-amber-600 rounded-lg hover:bg-slate-100"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(w.id)}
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
          {filteredWarranties.map(w => (
            <div key={w.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-slate-400 font-mono">{w.id}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                    w.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                  }`}>{w.status}</span>
                </div>

                <h3 className="font-bold text-slate-900 text-sm">{w.customerName}</h3>
                <span className="text-[10px] font-bold text-brand-blue-600 bg-brand-blue-50 px-2 py-0.5 rounded mt-1 inline-block">
                  {w.productName}
                </span>

                <div className="bg-slate-50/50 rounded-xl p-3 border border-slate-100 mt-4 space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-sans">Serial Number:</span>
                    <strong className="text-slate-900">{w.serialNumber}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-sans">Warranty Expiry:</span>
                    <strong className="text-amber-600">{w.expiryDate}</strong>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 mt-4 pt-3 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-sans">Started: {w.startDate}</span>
                <div className="flex space-x-1">
                  <button
                    onClick={() => { setViewingWarranty(w); setShowViewModal(true); }}
                    className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 rounded-lg border border-slate-100"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleOpenEdit(w)}
                    className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-amber-600 rounded-lg border border-slate-100"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(w.id)}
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

      {/* ADD / EDIT WARRANTY MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-150 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900">
                {editingWarranty ? `Edit Warranty Details - ${editingWarranty.id}` : 'Create System Warranty'}
              </h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveWarranty} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Link to Dispatch Job</label>
                <select
                  value={formJobId}
                  onChange={e => {
                    setFormJobId(e.target.value);
                    const j = jobs.find(job => job.id === e.target.value);
                    if (j) setFormSerialNumber(`SN-${j.jobNo}-${Date.now().toString().slice(-4)}`);
                  }}
                  className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-semibold text-slate-800"
                >
                  <option value="">-- No linked job (Manual Register) --</option>
                  {jobs.map(j => (
                    <option key={j.id} value={j.id}>{j.jobNo} - {j.customerName} ({j.jobType})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Product System Name</label>
                <select
                  value={formProductName}
                  onChange={e => setFormProductName(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-bold text-brand-blue-700"
                >
                  <option value="Whole House Triple Sediment System">Whole House Triple Sediment System (PureFlow Ultimate)</option>
                  <option value="Reverse Osmosis Under-Sink">Reverse Osmosis Under-Sink (PureFlow RO)</option>
                  <option value="Alkline Under-Sink RO System">Alkaline Under-Sink RO System</option>
                  <option value="UV Sterilization Chamber Spares">UV Sterilization Spares</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Manufacturer Serial Number</label>
                <input
                  type="text"
                  required
                  value={formSerialNumber}
                  onChange={e => setFormSerialNumber(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl p-2.5 font-mono font-bold text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Coverage Period (ACL)</label>
                  <select
                    onChange={e => handleStartDateAndDurationChange(formStartDate, Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white text-slate-700 font-semibold"
                  >
                    <option value={12}>12 Months coverage</option>
                    <option value={24}>24 Months Extended</option>
                    <option value={36}>36 Months Premium coverage</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Status</label>
                  <select
                    value={formStatus}
                    onChange={e => setFormStatus(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-semibold"
                  >
                    <option value="Active">Active Standing</option>
                    <option value="Expired">Expired</option>
                    <option value="Voided">Voided</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Start Date</label>
                  <input
                    type="date"
                    required
                    value={formStartDate}
                    onChange={e => handleStartDateAndDurationChange(e.target.value, 12)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Expiry Date (Calculated)</label>
                  <input
                    type="date"
                    required
                    value={formExpiryDate}
                    onChange={e => setFormExpiryDate(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 font-mono font-bold text-amber-700 bg-amber-50 border-amber-100"
                  />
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
                  Save Warranty Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW DETAILS */}
      {showViewModal && viewingWarranty && (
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
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-black text-slate-900 uppercase font-mono">System Warranty Registry</h3>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">Coverage Code: {viewingWarranty.id}</p>
            </div>

            <div className="space-y-4 text-xs font-sans">
              <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100 space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">Customer Covered:</span>
                  <strong className="text-slate-900">{viewingWarranty.customerName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Filtration System:</span>
                  <strong className="text-brand-blue-700 font-bold">{viewingWarranty.productName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Serial Code:</span>
                  <strong className="text-slate-950 font-mono">{viewingWarranty.serialNumber}</strong>
                </div>
              </div>

              <div className="p-4 bg-amber-50/20 rounded-2xl border border-amber-100/50 space-y-2.5">
                <div className="flex justify-between">
                  <span className="text-amber-800 font-bold">Expires:</span>
                  <strong className="text-amber-700 font-mono">{viewingWarranty.expiryDate}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Commencement:</span>
                  <span className="font-mono">{viewingWarranty.startDate}</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-150">
                <span className="text-slate-400 font-semibold">Warranty Status (ACL):</span>
                <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold uppercase text-[9px] font-mono">
                  {viewingWarranty.status}
                </span>
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  onClick={() => handleOpenEdit(viewingWarranty)}
                  className="flex-1 bg-[#0151aa] hover:bg-[#004da1] text-white font-extrabold py-2.5 rounded-xl text-center shadow-sm flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <Edit3 className="h-4 w-4" />
                  <span>Edit Warranty Coverage</span>
                </button>
                <button
                  onClick={() => handleDelete(viewingWarranty.id)}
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
