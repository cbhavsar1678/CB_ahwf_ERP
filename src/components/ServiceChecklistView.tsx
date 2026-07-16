/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  ClipboardCheck, 
  Plus, 
  Download, 
  Search, 
  Trash2, 
  Edit3, 
  Eye, 
  Grid, 
  List, 
  Camera, 
  CheckSquare, 
  Square, 
  FileSignature, 
  CheckCircle, 
  X,
  FileText,
  UploadCloud
} from 'lucide-react';
import { Job, Customer } from '../types';

interface ServiceChecklistViewProps {
  jobs: Job[];
  setJobs: React.Dispatch<React.SetStateAction<Job[]>>;
  customers: Customer[];
}

export default function ServiceChecklistView({
  jobs,
  setJobs,
  customers
}: ServiceChecklistViewProps) {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  // Modals & Checklist states
  const [showChecklistModal, setShowChecklistModal] = useState(false);
  const [activeJob, setActiveJob] = useState<Job | null>(null);

  // Checklist Form details
  const [preInstallInspection, setPreInstallInspection] = useState(false);
  const [pressureTestPsi, setPressureTestPsi] = useState(65);
  const [membraneSealed, setMembraneSealed] = useState(false);
  const [flushExecuted, setFlushExecuted] = useState(false);
  const [leakCheckPassed, setLeakCheckPassed] = useState(false);
  const [customerSigned, setCustomerSigned] = useState(false);

  // Digital Signature Canvas Refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);

  // File / Photo upload simulator state
  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  // Setup canvas event listeners for mouse drawing
  useEffect(() => {
    if (showChecklistModal && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = '#0151aa';
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
      }
    }
  }, [showChecklistModal, activeJob]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    setIsDrawing(true);
    setHasSignature(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    setHasSignature(false);
  };

  // Mock Photo Upload Trigger
  const handlePhotoUploadSimulate = () => {
    const mockPhotos = [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=200'
    ];
    setUploadedPhotos(prev => [...prev, mockPhotos[prev.length % 2]]);
  };

  const handleOpenChecklist = (job: Job) => {
    setActiveJob(job);
    setPreInstallInspection(job.checklist?.preInstallInspection || false);
    setPressureTestPsi(job.checklist?.pressureTestPsi || 65);
    setMembraneSealed(job.checklist?.membraneSealed || false);
    setFlushExecuted(job.checklist?.flushExecuted || false);
    setLeakCheckPassed(job.checklist?.leakCheckPassed || false);
    setCustomerSigned(job.checklist?.customerSigned || false);
    setUploadedPhotos([]);
    setHasSignature(job.checklist?.customerSigned || false);
    setShowChecklistModal(true);
  };

  const handleSaveChecklist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeJob) return;

    // Save checklist back to jobs list
    setJobs(prev => prev.map(j => j.id === activeJob.id ? {
      ...j,
      status: 'Completed', // Checklist completion transitions status to Completed
      checklist: {
        preInstallInspection,
        pressureTestPsi: Number(pressureTestPsi),
        membraneSealed,
        flushExecuted,
        leakCheckPassed,
        customerSigned: hasSignature
      }
    } : j));

    setShowChecklistModal(false);
  };

  const exportCSV = () => {
    const headers = "JobID,CustomerName,TechnicianName,PreInstallChecked,PressureTestedPsi,LeakCheckedPassed,Signed\n";
    const rows = jobs.map(j => 
      `"${j.id}","${j.customerName}","${j.technicianName}",${j.checklist?.preInstallInspection || false},${j.checklist?.pressureTestPsi || 0},${j.checklist?.leakCheckPassed || false},${j.checklist?.customerSigned || false}`
    ).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahwf_service_checklists_${Date.now()}.csv`;
    link.click();
  };

  const exportPDF = () => {
    alert("Compiling certified Plumber compliance checklists and digital signatures...");
    const content = `
      ===========================================================
               AUSSIE HOME WATER - AUDITED TRADESMAN CHECKLISTS
      ===========================================================
      Generated: 2026-07-15 UTC
      Checked compliance files: ${jobs.length} Active Work orders
      
      Service Compliance Matrix:
      -----------------------------------------------------------
      ${jobs.map(j => `Job: ${j.jobNo} - ${j.customerName} - PreInstall: ${j.checklist?.preInstallInspection ? 'PASS' : 'PENDING'} - Pressure: ${j.checklist?.pressureTestPsi || 0} PSI - LeakCheck: ${j.checklist?.leakCheckPassed ? 'OK' : 'FAIL'} - Signed: ${j.checklist?.customerSigned ? 'YES' : 'NO'}`).join("\n")}
      ===========================================================
    `;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahwf_compliance_checklist_audit_${Date.now()}.pdf`;
    link.click();
  };

  const filteredJobs = jobs.filter(j => 
    j.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    j.technicianName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    j.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Active Service Checklists</h2>
          <p className="text-xs text-slate-500 font-medium">Conduct certified plumbing system safety audits, verify line pressures, and capture digital sign-offs.</p>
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
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-xl border border-slate-150 flex-1">
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search checklists by customer, plumber technician or job No..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="bg-transparent focus:outline-hidden w-full text-slate-700 font-medium"
          />
        </div>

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

      {/* Main checklists list */}
      {viewMode === 'list' ? (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-mono font-bold border-b border-slate-200 uppercase tracking-wider">
                  <th className="p-4">Job Reference</th>
                  <th className="p-4">Customer Client</th>
                  <th className="p-4">Assigned Tradesman</th>
                  <th className="p-4">Pressure Line Test</th>
                  <th className="p-4">Leak Verification</th>
                  <th className="p-4">Signature Sign-off</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-sans text-slate-700">
                {filteredJobs.map(job => (
                  <tr key={job.id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4 font-mono font-bold text-slate-900">{job.jobNo}</td>
                    <td className="p-4 font-bold text-slate-900">{job.customerName}</td>
                    <td className="p-4 font-semibold text-slate-700">{job.technicianName}</td>
                    <td className="p-4 font-mono">
                      <span className={`px-2 py-0.5 rounded font-bold ${
                        (job.checklist?.pressureTestPsi || 0) > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {job.checklist?.pressureTestPsi || 0} PSI
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                        job.checklist?.leakCheckPassed ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {job.checklist?.leakCheckPassed ? 'Passed ✓' : 'Awaiting Test'}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                        job.checklist?.customerSigned ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {job.checklist?.customerSigned ? 'Signed' : 'Awaiting Sign'}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleOpenChecklist(job)}
                        className="px-3.5 py-1.5 bg-[#0151aa] hover:bg-[#004da1] text-white font-extrabold text-xs rounded-lg shadow-xs cursor-pointer inline-flex items-center space-x-1"
                      >
                        <ClipboardCheck className="h-3.5 w-3.5" />
                        <span>Perform Checklist</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* GRID RENDER */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredJobs.map(job => (
            <div key={job.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-slate-400 font-mono">{job.jobNo}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                    job.checklist?.leakCheckPassed ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                  }`}>{job.checklist?.leakCheckPassed ? 'Verified Passed' : 'Awaiting Verification'}</span>
                </div>

                <h3 className="font-bold text-slate-900 text-sm">{job.customerName}</h3>
                <span className="text-[10px] text-slate-400 font-mono mt-0.5">Assigned: {job.technicianName}</span>

                <div className="bg-slate-50/50 rounded-xl p-3 border border-slate-100 mt-4 space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-sans">Line Pressure:</span>
                    <strong className="text-slate-900">{job.checklist?.pressureTestPsi || 0} PSI</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-sans">Sign-off Status:</span>
                    <strong className="text-brand-blue-700">{job.checklist?.customerSigned ? 'Signed' : 'Pending'}</strong>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleOpenChecklist(job)}
                className="w-full bg-[#0151aa] hover:bg-[#004da1] text-white py-2 rounded-xl text-center font-extrabold text-xs shadow-xs mt-4 flex items-center justify-center space-x-1 cursor-pointer"
              >
                <ClipboardCheck className="h-4 w-4" />
                <span>Perform Auditing Check</span>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* CHECKLIST MODAL */}
      {showChecklistModal && activeJob && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 overflow-y-auto max-h-[90vh]">
            <div className="flex items-center justify-between border-b border-slate-150 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900">
                Compliance Checklist - {activeJob.jobNo}
              </h3>
              <button onClick={() => setShowChecklistModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveChecklist} className="space-y-4 text-xs">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 space-y-1.5">
                <h4 className="font-bold text-slate-900 font-mono text-[10px] uppercase tracking-wider">Job Context</h4>
                <div className="flex justify-between">
                  <span className="text-slate-500">Customer Name:</span>
                  <strong className="text-slate-800">{activeJob.customerName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Scheduled Plumber:</span>
                  <strong className="text-slate-800">{activeJob.technicianName}</strong>
                </div>
              </div>

              {/* Toggles */}
              <div className="space-y-3">
                <h4 className="font-bold text-slate-900 font-mono text-[10px] uppercase tracking-wider">Plumber Safety Checks</h4>
                
                <div
                  onClick={() => setPreInstallInspection(!preInstallInspection)}
                  className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 cursor-pointer"
                >
                  <span className="font-semibold text-slate-700">1. Pre-Installation Safety Inspection Executed</span>
                  {preInstallInspection ? (
                    <CheckSquare className="h-5 w-5 text-brand-blue-600" />
                  ) : (
                    <Square className="h-5 w-5 text-slate-300" />
                  )}
                </div>

                <div className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-xl">
                  <span className="font-semibold text-slate-700">2. High Pressure Tested Water Line (PSI)</span>
                  <input
                    type="number"
                    value={pressureTestPsi}
                    onChange={e => setPressureTestPsi(Number(e.target.value))}
                    className="w-20 border border-slate-200 rounded-lg p-1.5 font-mono text-center font-bold text-slate-800 bg-slate-50"
                  />
                </div>

                <div
                  onClick={() => setMembraneSealed(!membraneSealed)}
                  className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 cursor-pointer"
                >
                  <span className="font-semibold text-slate-700">3. Under-sink Filter / RO Membrane Sealed</span>
                  {membraneSealed ? (
                    <CheckSquare className="h-5 w-5 text-brand-blue-600" />
                  ) : (
                    <Square className="h-5 w-5 text-slate-300" />
                  )}
                </div>

                <div
                  onClick={() => setFlushExecuted(!flushExecuted)}
                  className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 cursor-pointer"
                >
                  <span className="font-semibold text-slate-700">4. High Volume System Water Line Flush Executed</span>
                  {flushExecuted ? (
                    <CheckSquare className="h-5 w-5 text-brand-blue-600" />
                  ) : (
                    <Square className="h-5 w-5 text-slate-300" />
                  )}
                </div>

                <div
                  onClick={() => setLeakCheckPassed(!leakCheckPassed)}
                  className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 cursor-pointer"
                >
                  <span className="font-semibold text-slate-700">5. Multi-Point Water Line Leak Check Verification Passed</span>
                  {leakCheckPassed ? (
                    <CheckSquare className="h-5 w-5 text-brand-blue-600" />
                  ) : (
                    <Square className="h-5 w-5 text-slate-300" />
                  )}
                </div>
              </div>

              {/* Photos upload section */}
              <div className="border-t border-slate-150 pt-3">
                <h4 className="font-bold text-slate-900 font-mono text-[10px] uppercase tracking-wider mb-2">Plumbing Water Line Photo Logs</h4>
                
                <div
                  onClick={handlePhotoUploadSimulate}
                  className="border-2 border-dashed border-slate-200 rounded-2xl p-4 text-center hover:bg-slate-50 transition cursor-pointer flex flex-col items-center justify-center space-y-1.5"
                >
                  <UploadCloud className="h-7 w-7 text-slate-400 shrink-0" />
                  <span className="font-bold text-slate-700">Click to upload water line logs</span>
                  <span className="text-[10px] text-slate-400 font-mono">PNG or JPEG water compliance proof logs</span>
                </div>

                {uploadedPhotos.length > 0 && (
                  <div className="grid grid-cols-4 gap-2 mt-3">
                    {uploadedPhotos.map((url, i) => (
                      <div key={i} className="aspect-square rounded-xl overflow-hidden border border-slate-150 relative">
                        <img src={url} alt="Compliance Log" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        <span className="absolute bottom-1 right-1 bg-emerald-500 text-white font-mono text-[8px] font-bold px-1 rounded">LOG {i + 1}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Plumber Signature Pad */}
              <div className="border-t border-slate-150 pt-3">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-slate-900 font-mono text-[10px] uppercase tracking-wider">Licensed Tradesman Compliance Signature</h4>
                  <button
                    type="button"
                    onClick={clearSignature}
                    className="text-rose-500 font-mono font-bold hover:underline"
                  >
                    Clear sign
                  </button>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
                  <canvas
                    ref={canvasRef}
                    width={460}
                    height={100}
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    className="w-full bg-slate-50 cursor-crosshair touch-none"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowChecklistModal(false)}
                  className="px-4 py-2 text-slate-500 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold cursor-pointer"
                >
                  Submit Certified Checklist
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
