/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Copy, Check, FileCode, Database, Server, Cpu } from 'lucide-react';

export default function LaravelBlueprintView() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const blueprints = [
    {
      title: 'Database Migration: Jobs & Service Checklist',
      language: 'PHP',
      icon: Database,
      description: 'Creates jobs table with embedded JSON or dedicated schema for service checklists and water purification status fields.',
      code: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('jobs', function (Blueprint $table) {
            $table->id();
            $table->string('job_no')->unique(); // e.g., JOB-2026-1002
            $table->foreignId('customer_id')->constrained()->onDelete('cascade');
            $table->foreignId('technician_id')->nullable()->constrained('technicians')->onDelete('set null');
            $table->string('property_address');
            $table->enum('job_type', ['Installation', 'Repair', 'Routine Service', 'Emergency']);
            $table->date('scheduled_date');
            $table->string('time_slot'); // e.g. Morning, Afternoon
            $table->enum('status', ['Pending', 'Dispatched', 'In Progress', 'Completed', 'Cancelled'])->default('Pending');
            $table->decimal('price', 10, 2);
            $table->integer('warranty_period_months')->default(12);
            
            // Service Checklist structured fields
            $table->json('checklist')->nullable(); // pre_install_inspection, pressure_test_psi, etc.
            
            $table->text('notes')->nullable();
            $table->timestamps();
        });
        
        // Also add indexes for dispatch performance
        Schema::table('jobs', function (Blueprint $table) {
            $table->index(['scheduled_date', 'status']);
            $table->index('job_no');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('jobs');
    }
};`
    },
    {
      title: 'Livewire Component: DispatchBoard.php',
      language: 'PHP',
      icon: Server,
      description: 'Server-side reactive dispatch handler supporting technician availability, map coordinates, and instant state modification.',
      code: `<?php

namespace App\\Http\\Livewire\\Operations;

use Livewire\\Component;
use App\\Models\\Job;
use App\\Models\\Technician;
use Carbon\\Carbon;

class DispatchBoard extends Component
{
    public $selectedDate;
    public $activeTechId;
    public $searchQuery = '';

    protected $queryString = ['selectedDate', 'activeTechId'];

    public function mount()
    {
        $this->selectedDate = $this->selectedDate ?? Carbon::now()->format('Y-m-d');
    }

    public function dispatchJob($jobId, $techId)
    {
        $job = Job::findOrFail($jobId);
        $technician = Technician::findOrFail($techId);

        $job->update([
            'technician_id' => $techId,
            'status' => 'Dispatched'
        ]);

        // Trigger SMS notification template event
        event(new \\App\\Events\\JobDispatched($job));

        session()->flash('message', "Job {$job->job_no} assigned to {$technician->name} successfully.");
    }

    public function updateJobStatus($jobId, $status)
    {
        $job = Job::findOrFail($jobId);
        $job->update(['status' => $status]);
        
        $this->dispatchBrowserEvent('notify', [
            'type' => 'success',
            'message' => "Job {$job->job_no} status updated to {$status}."
        ]);
    }

    public function render()
    {
        $jobs = Job::where('scheduled_date', $this->selectedDate)
            ->with(['customer', 'technician'])
            ->when($this->searchQuery, function($query) {
                $query->where('job_no', 'like', '%' . $this->searchQuery . '%')
                    ->orWhereHas('customer', function($q) {
                        $q->where('name', 'like', '%' . $this->searchQuery . '%');
                    });
            })
            ->get();

        $technicians = Technician::where('status', 'Active')->get();

        return view('livewire.operations.dispatch-board', [
            'jobs' => $jobs,
            'technicians' => $technicians
        ])->layout('layouts.admin');
    }
}`
    },
    {
      title: 'Blade Template: dispatch-board.blade.php (Tailwind Styled)',
      language: 'HTML / Blade',
      icon: FileCode,
      description: 'Mobile-first, premium list-grid dispatch panel with responsive status indicators, action dropdowns, and dynamic technician pills.',
      code: `<div class="p-6 bg-slate-50 min-h-screen">
    <!-- Header Controls -->
    <div class="md:flex md:items-center md:justify-between mb-8">
        <div class="flex-1 min-w-0">
            <h2 class="text-2xl font-bold leading-7 text-slate-900 sm:text-3xl sm:truncate font-sans tracking-tight">
                Field Dispatch Board
            </h2>
            <p class="mt-1 text-sm text-slate-500 font-sans">
                Real-time scheduling window for {{ Carbon\\Carbon::parse($selectedDate)->format('d M Y') }}
            </p>
        </div>
        <div class="mt-4 flex md:mt-0 md:ml-4 space-x-3">
            <input 
                type="date" 
                wire:model="selectedDate"
                class="rounded-lg border-slate-200 text-sm focus:ring-sky-500 focus:border-sky-500 block p-2.5 bg-white shadow-sm"
            >
            <input 
                type="text" 
                wire:model.debounce.300ms="searchQuery" 
                placeholder="Search jobs or clients..."
                class="rounded-lg border-slate-200 text-sm focus:ring-sky-500 focus:border-sky-500 block p-2.5 bg-white shadow-sm w-64"
            >
        </div>
    </div>

    <!-- Main Livewire Dashboard Layout -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Active Dispatch List -->
        <div class="lg:col-span-2 space-y-4">
            <div class="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <div class="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                    <span class="text-xs font-semibold uppercase tracking-wider text-slate-500 font-mono">Job Dispatch Queue</span>
                    <span class="bg-sky-100 text-sky-800 text-xs px-2.5 py-0.5 rounded-full font-semibold font-mono">
                        {{ $jobs->count() }} Tasks
                    </span>
                </div>

                <div class="divide-y divide-slate-100">
                    @forelse($jobs as $job)
                        <div class="p-6 hover:bg-slate-50/70 transition duration-150 ease-in-out">
                            <div class="flex items-center justify-between mb-2">
                                <div class="flex items-center space-x-3">
                                    <span class="text-sm font-bold text-slate-900 font-mono">{{ $job->job_no }}</span>
                                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700">
                                        {{ $job->job_type }}
                                    </span>
                                </div>
                                <span class="px-3 py-1 rounded-full text-xs font-semibold font-mono
                                    {{ $job->status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : '' }}
                                    {{ $job->status === 'In Progress' ? 'bg-amber-100 text-amber-800' : '' }}
                                    {{ $job->status === 'Dispatched' ? 'bg-sky-100 text-sky-800' : '' }}
                                    {{ $job->status === 'Pending' ? 'bg-slate-100 text-slate-600' : '' }}
                                ">
                                    {{ $job->status }}
                                </span>
                            </div>

                            <p class="text-sm font-medium text-slate-900">{{ $job->customer->name }}</p>
                            <p class="text-xs text-slate-500 mt-0.5">{{ $job->property_address }}</p>

                            <!-- Dispatch Action Matrix -->
                            <div class="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                                <div class="flex items-center space-x-2">
                                    <span class="text-xs text-slate-400 font-sans">Technician:</span>
                                    @if($job->technician)
                                        <span class="text-xs font-semibold bg-slate-100 text-slate-800 px-2 py-1 rounded">
                                            {{ $job->technician->name }}
                                        </span>
                                    @else
                                        <span class="text-xs font-semibold text-rose-500 italic">Unassigned</span>
                                    @endif
                                </div>

                                <div class="flex space-x-2">
                                    <select 
                                        wire:change="dispatchJob({{ $job->id }}, $event.target.value)"
                                        class="text-xs border-slate-200 rounded p-1 focus:ring-sky-500"
                                    >
                                        <option value="">-- Assign Tech --</option>
                                        @foreach($technicians as $tech)
                                            <option value="{{ $tech->id }}">{{ $tech->name }} (\${{ $tech->hourly_rate }}/hr)</option>
                                        @endforeach
                                    </select>
                                </div>
                            </div>
                        </div>
                    @empty
                        <div class="p-12 text-center text-slate-400 font-sans">
                            No scheduled service calls found on this date.
                        </div>
                    @endforelse
                </div>
            </div>
        </div>

        <!-- Tech Availability Ledger -->
        <div class="space-y-6">
            <div class="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                <h3 class="text-sm font-bold uppercase tracking-wider text-slate-500 font-mono mb-4">
                    Active Contractors (ABN Certified)
                </h3>
                <div class="space-y-4">
                    @foreach($technicians as $tech)
                        <div class="flex items-center justify-between p-3 border border-slate-100 rounded-lg hover:border-slate-200 transition">
                            <div>
                                <h4 class="text-sm font-semibold text-slate-900">{{ $tech->name }}</h4>
                                <p class="text-xs text-slate-500 font-mono">ABN: {{ $tech->abn }}</p>
                                <p class="text-[11px] text-sky-600 font-sans mt-0.5">{{ $tech->licensing }}</p>
                            </div>
                            <span class="bg-emerald-50 text-emerald-700 text-xs px-2 py-0.5 rounded font-mono font-bold">
                                \${{ $tech->hourly_rate }}/hr
                            </span>
                        </div>
                    @endforeach
                </div>
            </div>
        </div>
        
    </div>
</div>`
    }
  ];

  const [activeTab, setActiveTab] = useState(0);

  return (
    <div id="laravel-blueprints-module" className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-6 lg:p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2.5 bg-brand-blue-50 rounded-2xl text-brand-blue-600 border border-brand-blue-100/50">
          <Cpu className="h-6 w-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900">Laravel / Livewire Architect Blueprint</h2>
          <p className="text-xs text-slate-500">Genuine production code matching our UI state parameters for the backend engineers</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-2 border-r border-slate-100 pr-4">
          <span className="text-xs font-bold font-mono text-slate-400 block mb-2 uppercase tracking-wider">Blueprints</span>
          {blueprints.map((bp, idx) => {
            const Icon = bp.icon;
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`w-full text-left p-3 rounded-2xl transition flex items-center space-x-3 text-xs font-medium ${
                  activeTab === idx
                    ? 'bg-brand-blue-50 text-brand-blue-700 font-semibold border-l-4 border-brand-blue-500 pl-2.5'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{bp.title}</span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-3 flex flex-col min-h-[400px]">
          <div className="bg-slate-900 rounded-2xl p-4 lg:p-5 flex-1 flex flex-col overflow-hidden shadow-inner border border-slate-800">
            <div className="flex justify-between items-center pb-3 border-b border-slate-800 mb-3 text-xs text-slate-400">
              <span className="font-mono bg-slate-800 px-2.5 py-1 rounded-lg text-brand-gold-400">
                {blueprints[activeTab].language}
              </span>
              <button
                onClick={() => copyToClipboard(blueprints[activeTab].code, activeTab)}
                className="flex items-center space-x-1 hover:text-white transition bg-slate-850 hover:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-800"
              >
                {copiedIndex === activeTab ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400 animate-pulse" />
                    <span className="text-emerald-400 font-bold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy Snippet</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-slate-400 mb-3 italic">
              {blueprints[activeTab].description}
            </p>
            <pre className="text-xs text-slate-200 font-mono overflow-auto max-h-[380px] p-3 leading-relaxed bg-slate-950/50 rounded-xl border border-slate-950/20">
              <code>{blueprints[activeTab].code}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
