/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  MapPin, 
  Plus, 
  Download, 
  Search, 
  Trash2, 
  Edit3, 
  Eye, 
  Grid, 
  List, 
  Clock, 
  CheckCircle, 
  X,
  FileText,
  Navigation,
  User,
  Activity,
  AlertCircle
} from 'lucide-react';
import { Job, Technician, Customer } from '../types';

interface FieldDispatchViewProps {
  jobs: Job[];
  setJobs: React.Dispatch<React.SetStateAction<Job[]>>;
  technicians: Technician[];
  customers: Customer[];
}

export default function FieldDispatchView({
  jobs,
  setJobs,
  technicians,
  customers
}: FieldDispatchViewProps) {
  const [viewMode, setViewMode] = useState<'calendar' | 'list' | 'map'>('calendar');
  const [calendarMode, setCalendarMode] = useState<'month' | 'day'>('month');
  const [searchTerm, setSearchTerm] = useState('');
  const [techFilter, setTechFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [viewingJob, setViewingJob] = useState<Job | null>(null);

  // Form Fields for Quick Jobs
  const [formCustomerId, setFormCustomerId] = useState('');
  const [formTechnicianId, setFormTechnicianId] = useState('');
  const [formJobType, setFormJobType] = useState<'Installation' | 'Repair' | 'Routine Service' | 'Emergency'>('Routine Service');
  const [formDate, setFormDate] = useState('2026-07-15');
  const [formTimeSlot, setFormTimeSlot] = useState<'Morning (8AM-12PM)' | 'Afternoon (12PM-4PM)' | 'Evening (4PM-8PM)'>('Morning (8AM-12PM)');
  const [formPrice, setFormPrice] = useState(150);
  const [formNotes, setFormNotes] = useState('');

  // Geographic Dispatch route simulation
  const dispatchRoutes = [
    { name: 'Milton Hub Route', color: '#0151aa', points: ['14 Depot Lane', '24 Brisbane Street', '12 Indooroopilly Rd'] },
    { name: 'Toowong Bypass Route', color: '#ea580c', points: ['Toowong Crossing', 'Sherwood Rd Filtration', 'St Lucia Quad'] }
  ];

  const handleOpenAdd = () => {
    setEditingJob(null);
    if (customers.length > 0) setFormCustomerId(customers[0].id);
    if (technicians.length > 0) setFormTechnicianId(technicians[0].id);
    setFormJobType('Routine Service');
    setFormDate('2026-07-15');
    setFormTimeSlot('Morning (8AM-12PM)');
    setFormPrice(150);
    setFormNotes('');
    setShowAddModal(true);
  };

  const handleOpenEdit = (job: Job) => {
    setEditingJob(job);
    setFormCustomerId(job.customerId);
    setFormTechnicianId(job.technicianId);
    setFormJobType(job.jobType);
    setFormDate(job.scheduledDate);
    setFormTimeSlot(job.timeSlot);
    setFormPrice(job.price);
    setFormNotes(job.notes || '');
    setShowAddModal(true);
    setShowViewModal(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to cancel and delete this dispatch job?")) {
      setJobs(prev => prev.filter(j => j.id !== id));
      if (viewingJob?.id === id) {
        setShowViewModal(false);
      }
    }
  };

  const handleSaveJob = (e: React.FormEvent) => {
    e.preventDefault();
    const cust = customers.find(c => c.id === formCustomerId);
    const tech = technicians.find(t => t.id === formTechnicianId);
    if (!cust || !tech) return;

    if (editingJob) {
      setJobs(prev => prev.map(j => j.id === editingJob.id ? {
        ...j,
        customerId: formCustomerId,
        customerName: cust.name,
        propertyAddress: cust.properties[0]?.address || '12 Indy Rd',
        technicianId: formTechnicianId,
        technicianName: tech.name,
        jobType: formJobType,
        scheduledDate: formDate,
        timeSlot: formTimeSlot,
        price: Number(formPrice),
        notes: formNotes
      } : j));
    } else {
      const newJob: Job = {
        id: `JOB-${Date.now().toString().slice(-4)}`,
        jobNo: `JOB-1${jobs.length + 100}`,
        customerId: formCustomerId,
        customerName: cust.name,
        propertyAddress: cust.properties[0]?.address || '12 Indy Rd',
        technicianId: formTechnicianId,
        technicianName: tech.name,
        jobType: formJobType,
        scheduledDate: formDate,
        timeSlot: formTimeSlot,
        status: 'Pending',
        price: Number(formPrice),
        warrantyPeriodMonths: 12,
        checklist: {
          preInstallInspection: false,
          pressureTestPsi: 0,
          membraneSealed: false,
          flushExecuted: false,
          leakCheckPassed: false,
          customerSigned: false
        },
        notes: formNotes,
        createdAt: '2026-07-15'
      };
      setJobs(prev => [newJob, ...prev]);
    }
    setShowAddModal(false);
  };

  const exportCSV = () => {
    const headers = "JobID,JobNo,CustomerName,TechnicianName,Type,ScheduledDate,TimeSlot,Price,Status\n";
    const rows = jobs.map(j => 
      `"${j.id}","${j.jobNo}","${j.customerName}","${j.technicianName}","${j.jobType}","${j.scheduledDate}","${j.timeSlot}",${j.price},"${j.status}"`
    ).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahwf_dispatch_schedule_${Date.now()}.csv`;
    link.click();
  };

  const exportPDF = () => {
    alert("Compiling certified Australian Water Standards Dispatch Log...");
    const content = `
      ===========================================================
               AUSSIE HOME WATER - COMPLIANCE DISPATCH LOG
      ===========================================================
      Generated: 2026-07-15 UTC
      Total Dispatched Jobs: ${jobs.length} Active Work orders
      
      Job Route Audits:
      -----------------------------------------------------------
      ${jobs.map(j => `ID: ${j.id} - ${j.customerName} - Tech: ${j.technicianName} - ${j.jobType} on ${j.scheduledDate} [${j.status}]`).join("\n")}
      ===========================================================
    `;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahwf_dispatch_compliance_audit_${Date.now()}.pdf`;
    link.click();
  };

  const filteredJobs = jobs.filter(j => {
    const matchesSearch = j.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          j.technicianName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          j.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTech = techFilter === 'All' || j.technicianId === techFilter;
    const matchesStatus = statusFilter === 'All' || j.status === statusFilter;
    return matchesSearch && matchesTech && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">On-field Dispatch & Routing</h2>
          <p className="text-xs text-slate-500 font-medium font-mono uppercase tracking-wider">Aussie Water Filtration Dispatch Center</p>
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
            <span>Quick Jobs</span>
          </button>
        </div>
      </div>

      {/* Mode selectors */}
      <div className="flex justify-between items-center bg-white rounded-2xl border border-slate-200 p-4 shadow-xs text-xs">
        <div className="flex space-x-1 bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setViewMode('calendar')}
            className={`px-4 py-2 rounded-lg transition ${viewMode === 'calendar' ? 'bg-white text-brand-blue-700 shadow-xs font-bold' : 'text-slate-500'}`}
          >
            Calendar view
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`px-4 py-2 rounded-lg transition ${viewMode === 'list' ? 'bg-white text-brand-blue-700 shadow-xs font-bold' : 'text-slate-500'}`}
          >
            Job Listing
          </button>
          <button
            onClick={() => setViewMode('map')}
            className={`px-4 py-2 rounded-lg transition ${viewMode === 'map' ? 'bg-white text-brand-blue-700 shadow-xs font-bold' : 'text-slate-500'}`}
          >
            Geographic Routes
          </button>
        </div>

        {viewMode === 'calendar' && (
          <div className="flex space-x-1 bg-slate-150 p-1 rounded-lg">
            <button
              onClick={() => setCalendarMode('month')}
              className={`px-3 py-1.5 rounded-md ${calendarMode === 'month' ? 'bg-white font-bold text-slate-800' : 'text-slate-500'}`}
            >
              Month view
            </button>
            <button
              onClick={() => setCalendarMode('day')}
              className={`px-3 py-1.5 rounded-md ${calendarMode === 'day' ? 'bg-white font-bold text-slate-800' : 'text-slate-500'}`}
            >
              Day view
            </button>
          </div>
        )}
      </div>

      {/* Filter panel */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-xl border border-slate-150 flex-1">
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search dispatch jobs by customer, technician or job ID..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="bg-transparent focus:outline-hidden w-full text-slate-700 font-medium"
          />
        </div>

        <div className="flex items-center space-x-2">
          <select
            value={techFilter}
            onChange={e => setTechFilter(e.target.value)}
            className="border border-slate-200 bg-white rounded-xl p-2.5 font-bold text-slate-600 cursor-pointer"
          >
            <option value="All">All Technicians</option>
            {technicians.map(t => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="border border-slate-200 bg-white rounded-xl p-2.5 font-bold text-slate-600 cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Dispatched">Dispatched</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      {/* CALENDAR VIEW */}
      {viewMode === 'calendar' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
          {calendarMode === 'month' ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-slate-800">July 2026</span>
                <span className="text-xs text-slate-400 font-mono">Brisbane/Sydney AEST timezone</span>
              </div>

              {/* Grid 7 columns */}
              <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest pb-2 border-b border-slate-100">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
              </div>

              <div className="grid grid-cols-7 gap-2 text-xs">
                {Array.from({ length: 14 }).map((_, i) => (
                  <div key={`blank-${i}`} className="aspect-square bg-slate-50/50 rounded-xl border border-slate-100 opacity-30"></div>
                ))}
                {/* Simulated active July dates */}
                {Array.from({ length: 14 }).map((_, i) => {
                  const dayNum = i + 15;
                  const dateString = `2026-07-${dayNum}`;
                  const jobsOnDay = filteredJobs.filter(j => j.scheduledDate === dateString);
                  return (
                    <div key={`day-${dayNum}`} className="aspect-square bg-slate-50 hover:bg-slate-100/80 rounded-2xl p-2 border border-slate-200/60 transition flex flex-col justify-between relative overflow-hidden">
                      <span className="font-mono font-bold text-slate-800">{dayNum}</span>
                      {jobsOnDay.length > 0 && (
                        <div className="space-y-1">
                          {jobsOnDay.slice(0, 2).map(j => (
                            <div
                              key={j.id}
                              onClick={() => { setViewingJob(j); setShowViewModal(true); }}
                              className="text-[9px] bg-sky-100 border border-sky-150 text-brand-blue-800 font-bold p-1 rounded-md cursor-pointer truncate"
                            >
                              {j.customerName.split(' ')[0]} - {j.jobType}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* DAY VIEW */
            <div className="space-y-4">
              <h3 className="font-bold text-slate-800 text-sm">Thursday, 15 July 2026</h3>
              <div className="divide-y divide-slate-100 border border-slate-150 rounded-2xl overflow-hidden text-xs">
                {filteredJobs.map(j => (
                  <div key={j.id} className="p-4 hover:bg-slate-50/50 transition flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-[#0151aa]">{j.timeSlot}</span>
                        <span className="text-slate-400 font-mono">{j.jobNo}</span>
                      </div>
                      <h4 className="font-bold text-slate-900">{j.customerName}</h4>
                      <div className="flex items-center space-x-1 text-slate-500">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{j.propertyAddress}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <div className="text-right">
                        <span className="block font-semibold text-slate-800">{j.technicianName}</span>
                        <span className="text-[10px] bg-slate-150 px-2 py-0.5 rounded-full font-mono text-slate-600">{j.status}</span>
                      </div>
                      <button
                        onClick={() => { setViewingJob(j); setShowViewModal(true); }}
                        className="p-2 bg-slate-50 border border-slate-200 text-slate-500 hover:text-brand-blue-600 rounded-xl"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* LIST VIEW */}
      {viewMode === 'list' && (
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-mono font-bold border-b border-slate-200 uppercase tracking-wider">
                  <th className="p-4">Job Code</th>
                  <th className="p-4">Customer Account</th>
                  <th className="p-4">Dispatch Target Site</th>
                  <th className="p-4">Assigned tradesman</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Schedule</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Quote price</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-sans text-slate-700 text-xs">
                {filteredJobs.map(job => (
                  <tr key={job.id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4 font-mono font-bold text-slate-900">{job.jobNo}</td>
                    <td className="p-4 font-bold text-slate-900">{job.customerName}</td>
                    <td className="p-4 text-slate-500">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        <span className="truncate max-w-[150px]">{job.propertyAddress}</span>
                      </div>
                    </td>
                    <td className="p-4 font-medium text-slate-800">{job.technicianName}</td>
                    <td className="p-4">
                      <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-mono text-[9px] font-bold uppercase">
                        {job.jobType}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="font-mono text-slate-900 font-semibold">{job.scheduledDate}</div>
                      <div className="text-[10px] text-slate-400">{job.timeSlot}</div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                        job.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                        job.status === 'In Progress' ? 'bg-sky-100 text-sky-800 animate-pulse' :
                        job.status === 'Dispatched' ? 'bg-purple-100 text-purple-800' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {job.status}
                      </span>
                    </td>
                    <td className="p-4 text-right font-mono font-bold text-slate-950">${job.price.toFixed(2)}</td>
                    <td className="p-4 text-right space-x-1.5 shrink-0">
                      <button
                        onClick={() => { setViewingJob(job); setShowViewModal(true); }}
                        className="p-1 text-slate-400 hover:text-[#0151aa] rounded-lg hover:bg-slate-100"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleOpenEdit(job)}
                        className="p-1 text-slate-400 hover:text-amber-600 rounded-lg hover:bg-slate-100"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(job.id)}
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

      {/* GEOGRAPHIC MAP VIEW */}
      {viewMode === 'map' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 lg:col-span-2 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider">Interactive Routing Visualizer</h3>
              <span className="text-xs text-brand-blue-700 font-bold">Brisbane Metro Depot Optimization</span>
            </div>

            {/* Simulated Geographic Path Grid map */}
            <div className="bg-slate-950 aspect-video rounded-2xl relative overflow-hidden flex items-center justify-center p-6 border border-slate-800">
              {/* Decorative coordinate grid lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c1d38_1px,transparent_1px),linear-gradient(to_bottom,#0c1d38_1px,transparent_1px)] bg-[size:30px_30px] opacity-40"></div>
              
              {/* Grid Radar animation circles */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-[#0151aa]/20 animate-pulse"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-[#0151aa]/10"></div>

              {/* Plotted Route Line Path */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <path d="M 120,80 L 260,180 L 410,130" stroke="#0151aa" strokeWidth="2.5" strokeDasharray="6 4" fill="none" className="animate-pulse" />
                <path d="M 190,220 L 320,90 C 350,110 390,160 410,130" stroke="#ea580c" strokeWidth="2.5" strokeDasharray="6 4" fill="none" />
              </svg>

              {/* Pin Plot points */}
              {/* Milton HQ Depot */}
              <div className="absolute top-[80px] left-[120px] -translate-x-1/2 -translate-y-1/2 text-center z-10">
                <div className="h-5 w-5 bg-[#0151aa] border-2 border-white rounded-full animate-bounce shadow-lg flex items-center justify-center"><Navigation className="h-2.5 w-2.5 text-white transform rotate-45" /></div>
                <span className="text-[9px] font-mono font-bold text-white bg-slate-900/90 px-1.5 py-0.5 rounded border border-slate-800 mt-1 block">HQ MILTON</span>
              </div>

              {/* Brisbane City Crossing */}
              <div className="absolute top-[180px] left-[260px] -translate-x-1/2 -translate-y-1/2 text-center z-10">
                <div className="h-4.5 w-4.5 bg-[#ea580c] border-2 border-white rounded-full shadow-lg flex items-center justify-center"><MapPin className="h-2.5 w-2.5 text-white" /></div>
                <span className="text-[9px] font-mono font-bold text-white bg-slate-900/90 px-1.5 py-0.5 rounded border border-slate-800 mt-1 block">TOOWONG</span>
              </div>

              {/* Indooroopilly */}
              <div className="absolute top-[130px] left-[410px] -translate-x-1/2 -translate-y-1/2 text-center z-10">
                <div className="h-4.5 w-4.5 bg-emerald-500 border-2 border-white rounded-full shadow-lg flex items-center justify-center"><MapPin className="h-2.5 w-2.5 text-white" /></div>
                <span className="text-[9px] font-mono font-bold text-white bg-slate-900/90 px-1.5 py-0.5 rounded border border-slate-800 mt-1 block">INDOOROOPILLY</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
              <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider mb-4">Active Dispatch Routes</h3>
              <div className="space-y-3">
                {dispatchRoutes.map(route => (
                  <div key={route.name} className="p-4 bg-slate-50 rounded-2xl border border-slate-150 space-y-2">
                    <div className="flex items-center justify-between">
                      <strong className="text-xs font-bold text-slate-800">{route.name}</strong>
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: route.color }}></span>
                    </div>
                    <div className="space-y-1 text-[10px] text-slate-500 font-mono">
                      {route.points.map((pt, index) => (
                        <div key={pt} className="flex items-center space-x-1.5">
                          <span className="w-3.5 h-3.5 bg-slate-200 text-slate-600 rounded-full flex items-center justify-center text-[8px] font-bold">{index + 1}</span>
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* QUICK JOB ADD MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-150 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900">
                {editingJob ? `Edit Job File - ${editingJob.jobNo}` : 'Raise Quick Job Dispatch'}
              </h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveJob} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Target Customer Profile</label>
                <select
                  value={formCustomerId}
                  onChange={e => setFormCustomerId(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-bold"
                >
                  {customers.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.companyName || 'Residential'})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Assign Tradesman / Technician</label>
                <select
                  value={formTechnicianId}
                  onChange={e => setFormTechnicianId(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-bold text-brand-blue-700"
                >
                  {technicians.map(t => (
                    <option key={t.id} value={t.id}>{t.name} (${t.hourlyRate}/hr)</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Job Category</label>
                  <select
                    value={formJobType}
                    onChange={e => setFormJobType(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-semibold"
                  >
                    <option value="Installation">System Installation</option>
                    <option value="Repair">System Repair</option>
                    <option value="Routine Service">Routine Service Cartridges</option>
                    <option value="Emergency">Emergency Leak Response</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Job Cost Price ($ AUD)</label>
                  <input
                    type="number"
                    required
                    value={formPrice}
                    onChange={e => setFormPrice(Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-xl p-2.5 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Schedule Date</label>
                  <input
                    type="date"
                    required
                    value={formDate}
                    onChange={e => setFormDate(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Preferred Time slot</label>
                  <select
                    value={formTimeSlot}
                    onChange={e => setFormTimeSlot(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                  >
                    <option value="Morning (8AM-12PM)">Morning (8AM-12PM)</option>
                    <option value="Afternoon (12PM-4PM)">Afternoon (12PM-4PM)</option>
                    <option value="Evening (4PM-8PM)">Evening (4PM-8PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">On-field Notes / Dispatch Guidelines</label>
                <textarea
                  value={formNotes}
                  onChange={e => setFormNotes(e.target.value)}
                  placeholder="e.g. Check water flow rate of pre-filtration canister first."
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
                  Save Dispatch File
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW JOB DETAILS MODAL */}
      {showViewModal && viewingJob && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative">
            <button
              onClick={() => setShowViewModal(false)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-center mb-6">
              <div className="mx-auto h-12 w-12 bg-[#0151aa]/5 text-[#0151aa] rounded-full flex items-center justify-center mb-2 border border-[#0151aa]/10">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-black text-slate-900 uppercase font-mono">Job Dispatch Ticket</h3>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">Reference No: {viewingJob.jobNo}</p>
            </div>

            <div className="space-y-4 text-xs font-sans">
              <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100 space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Customer:</span>
                  <strong className="text-slate-900">{viewingJob.customerName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Target Address:</span>
                  <strong className="text-slate-900 text-right">{viewingJob.propertyAddress}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Assigned Tradesman:</span>
                  <strong className="text-brand-blue-700 font-bold">{viewingJob.technicianName}</strong>
                </div>
              </div>

              <div className="p-4 bg-sky-50/20 rounded-2xl border border-sky-100/50 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold">Scheduled Target Date:</span>
                  <strong className="text-slate-900 font-mono">{viewingJob.scheduledDate}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold">Allocated Slot:</span>
                  <strong className="text-slate-900">{viewingJob.timeSlot}</strong>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-150">
                <span className="text-slate-400 font-semibold">Direct Cost Value:</span>
                <strong className="text-slate-950 font-mono">${viewingJob.price.toFixed(2)} AUD</strong>
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  onClick={() => handleOpenEdit(viewingJob)}
                  className="flex-1 bg-[#0151aa] hover:bg-[#004da1] text-white font-extrabold py-2.5 rounded-xl text-center shadow-sm flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <Edit3 className="h-4 w-4" />
                  <span>Modify Dispatch File</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
