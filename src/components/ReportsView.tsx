/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BarChart, 
  TrendingUp, 
  PieChart, 
  LineChart, 
  UserCheck, 
  Settings, 
  CheckCircle,
  Clock,
  MapPin,
  Droplets,
  Wrench,
  AlertCircle,
  Activity,
  UserCircle
} from 'lucide-react';
import { Job, Subscription, InventoryItem, Technician } from '../types';

interface ReportsViewProps {
  jobs: Job[];
  subscriptions: Subscription[];
  inventory: InventoryItem[];
  technicians: Technician[];
}

export default function ReportsView({
  jobs,
  subscriptions,
  inventory,
  technicians
}: ReportsViewProps) {
  const [reportVertical, setReportVertical] = useState<'sales' | 'jobs' | 'stock' | 'techs' | 'tasks'>('sales');

  const totalSales = jobs
    .filter(j => j.status === 'Completed')
    .reduce((sum, j) => sum + j.price, 0) + 
    subscriptions.filter(s => s.status === 'Active').reduce((sum, s) => sum + s.priceMonthly, 0);

  // Task Analytics calculations
  const totalTasks = jobs.length;
  const completedTasks = jobs.filter(j => j.status === 'Completed').length;
  const pendingTasks = jobs.filter(j => j.status === 'Pending').length;
  const dispatchedTasks = jobs.filter(j => j.status === 'Dispatched').length;
  const inProgressTasks = jobs.filter(j => j.status === 'In Progress').length;
  const cancelledTasks = jobs.filter(j => j.status === 'Cancelled').length;
  
  const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  
  // Calculate workload per technician
  const techWorkload = technicians.map(tech => {
    const assignedJobs = jobs.filter(j => j.technicianId === tech.id);
    const completed = assignedJobs.filter(j => j.status === 'Completed').length;
    return {
      name: tech.name,
      total: assignedJobs.length,
      completed,
      pending: assignedJobs.length - completed
    };
  });

  return (
    <div className="space-y-6">
      {/* Sub navigation vertical select */}
      <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold w-max flex-wrap gap-1">
        <button
          onClick={() => setReportVertical('sales')}
          className={`px-4 py-2 rounded-lg transition cursor-pointer ${reportVertical === 'sales' ? 'bg-[#0151aa] text-white shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Sales & Subscriptions
        </button>
        <button
          onClick={() => setReportVertical('jobs')}
          className={`px-4 py-2 rounded-lg transition cursor-pointer ${reportVertical === 'jobs' ? 'bg-[#0151aa] text-white shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Jobs & Dispatches
        </button>
        <button
          onClick={() => setReportVertical('stock')}
          className={`px-4 py-2 rounded-lg transition cursor-pointer ${reportVertical === 'stock' ? 'bg-[#0151aa] text-white shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Inventory Turnover
        </button>
        <button
          onClick={() => setReportVertical('techs')}
          className={`px-4 py-2 rounded-lg transition cursor-pointer ${reportVertical === 'techs' ? 'bg-[#0151aa] text-white shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Contractor Performance
        </button>
        <button
          onClick={() => setReportVertical('tasks')}
          className={`px-4 py-2 rounded-lg transition cursor-pointer ${reportVertical === 'tasks' ? 'bg-[#0151aa] text-white shadow-xs font-bold' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Task Analytics
        </button>
      </div>

      {/* SALES REPORT */}
      {reportVertical === 'sales' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
            <h3 className="font-bold text-slate-800 flex items-center space-x-1.5">
              <TrendingUp className="h-4.5 w-4.5 text-emerald-500" />
              <span>Revenue Channels allocation</span>
            </h3>
            
            <div className="space-y-3.5">
              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Field Installation Services</span>
                  <span>78%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-[#0151aa] rounded-full" style={{ width: '78%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>PureFlow Subscriptions Recurring</span>
                  <span>15%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-[#6cc0f3] rounded-full" style={{ width: '15%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Over-the-counter Filter Sales</span>
                  <span>7%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full" style={{ width: '7%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 p-6 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase">Estimated ARR Potential</span>
              <span className="text-3xl font-extrabold text-slate-800 font-mono tracking-tight mt-1 block">
                ${(totalSales * 12).toLocaleString('en-AU', { maximumFractionDigits: 0 })}/yr
              </span>
              <p className="text-slate-500 text-[11px] mt-2 leading-relaxed">
                Aggregated run rate modeling based on active PureFlow Premium contracts and recurring preventative maintenance checklists.
              </p>
            </div>
            <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl text-emerald-800 font-semibold mt-4">
              98.2% Subscription renewal success rate this fiscal cycle!
            </div>
          </div>
        </div>
      )}

      {/* JOBS DISPATCH REPORT */}
      {reportVertical === 'jobs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
            <h3 className="font-bold text-slate-800 flex items-center space-x-1.5">
              <CheckCircle className="h-4.5 w-4.5 text-[#0151aa]" />
              <span>Service category distribution</span>
            </h3>

            <div className="space-y-3.5">
              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Routine Service & Flush</span>
                  <span>45%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-[#0151aa] rounded-full" style={{ width: '45%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Pure RO System Installations</span>
                  <span>35%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-[#6cc0f3] rounded-full" style={{ width: '35%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Emergency Leak Responses</span>
                  <span>20%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full" style={{ width: '20%' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-3">
            <h4 className="font-bold text-slate-800">Dispatch Performance SLAs</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
                <span>Average Response Duration (Emergency)</span>
                <span className="font-mono font-bold text-slate-800">42 Minutes</span>
              </div>
              <div className="flex items-center justify-between p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
                <span>First-Visit Resolution Success Rate</span>
                <span className="font-mono font-bold text-emerald-600">94.8%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STOCK INVENTORY TURNOVER REPORT */}
      {reportVertical === 'stock' && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 text-xs space-y-4">
          <h3 className="font-bold text-slate-800">Hardware Allocation Turnover Rate</h3>
          <p className="text-slate-400">Average days parts sit in main storage warehouse before technician dispatch</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-[10px] text-slate-400 font-mono font-bold block">Carbon Blocks (10")</span>
              <span className="text-xl font-bold font-mono text-slate-800">14.2 Days</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-[10px] text-slate-400 font-mono font-bold block">OXY RICH RO Membranes</span>
              <span className="text-xl font-bold font-mono text-slate-800">28.5 Days</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-[10px] text-slate-400 font-mono font-bold block">Commercial UV Ballasts</span>
              <span className="text-xl font-bold font-mono text-slate-800">45.0 Days</span>
            </div>
          </div>
        </div>
      )}

      {/* CONTRACTOR PERFORMANCE REPORT */}
      {reportVertical === 'techs' && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 text-xs space-y-4">
          <h3 className="font-bold text-slate-800">Staff Plumbers & Contractors SLA Index</h3>
          <div className="space-y-3">
            {technicians.map((t) => (
              <div key={t.id} className="flex items-center justify-between p-3 border border-slate-100 rounded-xl hover:border-slate-200 transition">
                <div>
                  <h4 className="font-bold text-slate-900">{t.name}</h4>
                  <p className="text-[10px] text-slate-400 font-mono">Licensing certified: {t.licensing}</p>
                </div>
                <div className="flex items-center space-x-6 text-right font-mono">
                  <div>
                    <span className="text-slate-400 text-[10px] block">Checklist Completion</span>
                    <span className="font-bold text-emerald-600">100%</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px] block">Average Rating</span>
                    <span className="font-bold text-slate-800">{t.rating} / 5.0</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* NEW SUBTAB: TASK ANALYTICS */}
      {reportVertical === 'tasks' && (
        <div className="space-y-6 text-xs">
          {/* Key Metrics row */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 font-mono uppercase block">Total Dispatches</span>
              <span className="text-2xl font-black text-slate-900 font-mono block mt-1">{totalTasks}</span>
              <span className="text-[10px] text-slate-500 block mt-1">Lifecycle Tasks</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 font-mono uppercase block">Completed SLA</span>
              <span className="text-2xl font-black text-emerald-600 font-mono block mt-1">{completedTasks}</span>
              <span className="text-[10px] text-emerald-700 font-semibold block mt-1">✓ Closed Jobs</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 font-mono uppercase block">In Progress</span>
              <span className="text-2xl font-black text-[#0151aa] font-mono block mt-1">{inProgressTasks}</span>
              <span className="text-[10px] text-blue-700 block mt-1">● Active Onsite</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 font-mono uppercase block">Pending / Dispatched</span>
              <span className="text-2xl font-black text-amber-600 font-mono block mt-1">{pendingTasks + dispatchedTasks}</span>
              <span className="text-[10px] text-amber-700 block mt-1">⌛ In Pipeline</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm col-span-2 md:col-span-1">
              <span className="text-[10px] font-bold text-slate-400 font-mono uppercase block">Resolution Index</span>
              <span className="text-2xl font-black text-slate-900 font-mono block mt-1">{completionRate.toFixed(1)}%</span>
              <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${completionRate}%` }} />
              </div>
            </div>
          </div>

          {/* Detailed analysis grids */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 1. Workload Allocation Chart */}
            <div className="bg-white rounded-3xl border border-slate-100 p-6 lg:p-8 shadow-xs lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm flex items-center space-x-2">
                    <UserCheck className="h-5 w-5 text-[#0151aa]" />
                    <span>Contractor Workload Allocation</span>
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-1">Dispatches, pending logs, and closed jobs per technician.</p>
                </div>
              </div>

              <div className="space-y-5 pt-2">
                {techWorkload.map(item => {
                  const percentage = totalTasks > 0 ? (item.total / totalTasks) * 100 : 0;
                  return (
                    <div key={item.name} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-extrabold text-slate-800 flex items-center space-x-1.5">
                          <UserCircle className="h-4 w-4 text-slate-400" />
                          <span>{item.name}</span>
                        </span>
                        <span className="font-mono text-slate-500">
                          <strong className="text-slate-800">{item.total}</strong> assigned · 
                          <span className="text-emerald-600 font-bold ml-1">{item.completed} closed</span>
                        </span>
                      </div>
                      
                      {/* Bar Visualization */}
                      <div className="w-full bg-slate-100 h-3 rounded-full flex overflow-hidden">
                        <div 
                          className="bg-[#0151aa] h-full rounded-l transition-all duration-300" 
                          style={{ width: `${item.total > 0 ? (item.completed / item.total) * percentage : 0}%` }}
                          title="Completed Jobs"
                        />
                        <div 
                          className="bg-[#6cc0f3] h-full transition-all duration-300" 
                          style={{ width: `${item.total > 0 ? (item.pending / item.total) * percentage : 0}%` }}
                          title="Pending/In-Progress"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 flex items-center space-x-4 border-t border-slate-100 text-[10px] font-mono text-slate-400">
                <div className="flex items-center space-x-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#0151aa]" />
                  <span>Closed SLA</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#6cc0f3]" />
                  <span>Pending Queue</span>
                </div>
              </div>
            </div>

            {/* 2. Operational Dispatch Performance KPIs */}
            <div className="bg-white rounded-3xl border border-slate-100 p-6 lg:p-8 shadow-xs space-y-4">
              <h3 className="font-extrabold text-slate-900 text-sm flex items-center space-x-2 border-b border-slate-100 pb-4">
                <Activity className="h-5 w-5 text-emerald-500" />
                <span>Task Health Summary</span>
              </h3>

              <div className="space-y-4 pt-2">
                <div className="p-3 bg-emerald-50/50 rounded-2xl border border-emerald-100/50 flex justify-between items-center">
                  <div>
                    <span className="font-bold text-emerald-950 block">SLA Response Success</span>
                    <span className="text-[10px] text-emerald-700 block mt-0.5">Under 60 Mins Onsite</span>
                  </div>
                  <span className="font-mono text-lg font-black text-emerald-600">96.4%</span>
                </div>

                <div className="p-3 bg-sky-50/50 rounded-2xl border border-sky-100/50 flex justify-between items-center">
                  <div>
                    <span className="font-bold text-sky-950 block">Preventative Care Rate</span>
                    <span className="text-[10px] text-sky-700 block mt-0.5">Recurring Maintenance</span>
                  </div>
                  <span className="font-mono text-lg font-black text-sky-600">88.9%</span>
                </div>

                <div className="p-3 bg-rose-50/50 rounded-2xl border border-rose-100/50 flex justify-between items-center">
                  <div>
                    <span className="font-bold text-rose-950 block">Backlog Leak Alerter</span>
                    <span className="text-[10px] text-rose-700 block mt-0.5">Critical Pipe Failure Queue</span>
                  </div>
                  <span className="font-mono text-lg font-black text-rose-600">{cancelledTasks} Can</span>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-100 rounded-2xl">
                <h4 className="font-bold text-slate-800">Operational Bottleneck AI Summary</h4>
                <p className="text-slate-500 text-[10px] mt-1.5 leading-relaxed">
                  Melbourne/Sydney suburban regions report a 14% dispatch density increase due to regional winter plumbing audits. Recommending proactive subcontractor allocations.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
