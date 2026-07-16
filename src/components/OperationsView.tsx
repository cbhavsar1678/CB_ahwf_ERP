/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  CheckSquare, 
  Square, 
  AlertTriangle, 
  ShieldCheck, 
  Send, 
  Sparkles, 
  UserCheck,
  Flame,
  CheckCircle,
  Clock3,
  Wrench,
  BookOpen
} from 'lucide-react';
import { Job, Subscription, Warranty, Technician, Customer } from '../types';

import FieldDispatchView from './FieldDispatchView';
import ServiceChecklistView from './ServiceChecklistView';
import WarrantyView from './WarrantyView';
import SubscriptionView from './SubscriptionView';

interface OperationsViewProps {
  jobs: Job[];
  setJobs: React.Dispatch<React.SetStateAction<Job[]>>;
  subscriptions: Subscription[];
  setSubscriptions: React.Dispatch<React.SetStateAction<Subscription[]>>;
  warranties: Warranty[];
  setWarranties: React.Dispatch<React.SetStateAction<Warranty[]>>;
  technicians: Technician[];
  customers: Customer[];
  onUpdateJobChecklist: (jobId: string, checklistField: string, value: boolean | number) => void;
  onUpdateJobStatus: (jobId: string, status: Job['status']) => void;
  onSendRenewalNotice: (subId: string) => void;
}

export default function OperationsView({
  jobs,
  setJobs,
  subscriptions,
  setSubscriptions,
  warranties,
  setWarranties,
  technicians,
  customers,
  onUpdateJobChecklist,
  onUpdateJobStatus,
  onSendRenewalNotice
}: OperationsViewProps) {
  const [opsSubTab, setOpsSubTab] = useState<'dispatch' | 'service' | 'warranties' | 'renewals'>('dispatch');

  // Pre-expiry trigger logic: Any subscription where nextRenewalDate is within 30 days of July 15, 2026 (i.e. before August 15, 2026)
  const isWithinOneMonth = (dateStr: string) => {
    const today = new Date('2026-07-15');
    const renewalDate = new Date(dateStr);
    const timeDiff = renewalDate.getTime() - today.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    return daysDiff >= 0 && daysDiff <= 30;
  };

  return (
    <div className="space-y-6">
      {/* Sub tabs Selector Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-4 gap-4">
        <div className="flex bg-slate-100 p-1 rounded-2xl text-xs font-semibold w-max border border-slate-200/50">
          <button
            onClick={() => setOpsSubTab('dispatch')}
            className={`px-4.5 py-2.5 rounded-xl transition-all ${opsSubTab === 'dispatch' ? 'bg-white text-brand-blue-600 shadow-sm font-bold' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Field Dispatch & Routes
          </button>
          <button
            onClick={() => setOpsSubTab('service')}
            className={`px-4.5 py-2.5 rounded-xl transition-all ${opsSubTab === 'service' ? 'bg-white text-brand-blue-600 shadow-sm font-bold' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Service Checklist
          </button>
          <button
            onClick={() => setOpsSubTab('warranties')}
            className={`px-4.5 py-2.5 rounded-xl transition-all ${opsSubTab === 'warranties' ? 'bg-white text-brand-blue-600 shadow-sm font-bold' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Warranties Registry
          </button>
          <button
            onClick={() => setOpsSubTab('renewals')}
            className={`px-4.5 py-2.5 rounded-xl transition-all ${opsSubTab === 'renewals' ? 'bg-white text-brand-blue-600 shadow-sm font-bold' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Pre-Expiry Renewals
          </button>
        </div>

        <div className="text-right hidden md:block">
          <span className="text-[10px] text-slate-400 font-mono font-bold block">Brisbane Operations Center</span>
          <span className="text-xs text-brand-blue-700 font-black">HYDROFLOW ENGINE</span>
        </div>
      </div>

      {/* OPERATIONS SUBTAB CONTENT ROUTING */}
      {opsSubTab === 'dispatch' && (
        <FieldDispatchView
          jobs={jobs}
          setJobs={setJobs}
          technicians={technicians}
          customers={customers}
        />
      )}

      {opsSubTab === 'service' && (
        <ServiceChecklistView
          jobs={jobs}
          setJobs={setJobs}
          customers={customers}
        />
      )}

      {opsSubTab === 'warranties' && (
        <WarrantyView
          warranties={warranties}
          setWarranties={setWarranties}
          jobs={jobs}
        />
      )}

      {opsSubTab === 'renewals' && (
        <div className="space-y-6">
          <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl text-rose-950 text-xs">
            <h4 className="font-extrabold flex items-center space-x-1">
              <Flame className="h-4.5 w-4.5 text-rose-500" />
              <span>Renewals Trigger Engine Alert</span>
            </h4>
            <p className="mt-1">Subscriptions below automatically expire or renew within 30 days of July 15, 2026. Send early payment alerts or service updates to retain clients.</p>
          </div>

          <SubscriptionView
            subscriptions={subscriptions}
            setSubscriptions={setSubscriptions}
            customers={customers}
          />
        </div>
      )}
    </div>
  );
}
