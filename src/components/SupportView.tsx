/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LifeBuoy, 
  BookOpen, 
  HelpCircle, 
  Megaphone, 
  Plus, 
  Search,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { SupportTicket, KnowledgeArticle, Announcement } from '../types';

interface SupportViewProps {
  tickets: SupportTicket[];
  knowledgeBase: KnowledgeArticle[];
  faqs: { q: string; a: string }[];
  announcements: Announcement[];
  onAddTicket: (ticket: Omit<SupportTicket, 'id' | 'ticketNo' | 'createdAt'>) => void;
}

export default function SupportView({
  tickets,
  knowledgeBase,
  faqs,
  announcements,
  onAddTicket
}: SupportViewProps) {
  const [supSubTab, setSupSubTab] = useState<'tickets' | 'kb' | 'announcements'>('tickets');
  const [kbSearch, setKbSearch] = useState('');
  const [showTicketModal, setShowTicketModal] = useState(false);

  // New Ticket State
  const [custName, setCustName] = useState('');
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState<any>('Leakage Alert');
  const [priority, setPriority] = useState<any>('Medium');

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName || !subject) return;
    onAddTicket({
      customerName: custName,
      subject,
      category,
      priority,
      status: 'Open'
    });
    setCustName('');
    setSubject('');
    setShowTicketModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Tab navigation */}
      <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold w-max">
        <button
          onClick={() => setSupSubTab('tickets')}
          className={`px-4 py-2 rounded-lg transition ${supSubTab === 'tickets' ? 'bg-white text-sky-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Active Support Tickets
        </button>
        <button
          onClick={() => setSupSubTab('kb')}
          className={`px-4 py-2 rounded-lg transition ${supSubTab === 'kb' ? 'bg-white text-sky-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Knowledge Base & FAQs
        </button>
        <button
          onClick={() => setSupSubTab('announcements')}
          className={`px-4 py-2 rounded-lg transition ${supSubTab === 'announcements' ? 'bg-white text-sky-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          System Announcements
        </button>
      </div>

      {/* SUPPORT SUBTAB: TICKETS */}
      {supSubTab === 'tickets' && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider">
              Assigned Support Cases
            </h3>
            <button
              onClick={() => setShowTicketModal(true)}
              className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 px-4 rounded-xl text-xs flex items-center space-x-1 shadow-sm transition"
            >
              <Plus className="h-4 w-4" />
              <span>Raise Ticket</span>
            </button>
          </div>

          <div className="divide-y divide-slate-100 text-xs">
            {tickets.map((t) => (
              <div key={t.id} className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900 font-mono">{t.ticketNo}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      t.priority === 'Critical' ? 'bg-rose-100 text-rose-800' :
                      t.priority === 'High' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {t.priority}
                    </span>
                  </div>
                  <h4 className="font-semibold text-slate-800 mt-1">{t.customerName}</h4>
                  <p className="text-slate-600 mt-0.5">Subject: "{t.subject}"</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Category: {t.category}</p>
                </div>

                <span className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                  t.status === 'Open' ? 'bg-sky-100 text-sky-800' :
                  t.status === 'In Progress' ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-600'
                }`}>
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUPPORT SUBTAB: KNOWLEDGE BASE */}
      {supSubTab === 'kb' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          {/* KB Finder */}
          <div className="md:col-span-2 bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
            <div className="flex items-center space-x-2 bg-slate-50 border border-slate-100 rounded-xl p-2">
              <Search className="h-4 w-4 text-slate-400 shrink-0" />
              <input
                type="text"
                placeholder="Search procedures and technician guides..."
                value={kbSearch}
                onChange={e => setKbSearch(e.target.value)}
                className="bg-transparent focus:outline-hidden w-full"
              />
            </div>

            <div className="space-y-4">
              {knowledgeBase
                .filter(kb => kb.title.toLowerCase().includes(kbSearch.toLowerCase()) || kb.content.toLowerCase().includes(kbSearch.toLowerCase()))
                .map((kb) => (
                  <div key={kb.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50/20">
                    <span className="text-[9px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-mono font-bold uppercase">{kb.category}</span>
                    <h4 className="font-bold text-slate-900 mt-2 text-sm">{kb.title}</h4>
                    <p className="text-slate-500 mt-1 italic">"{kb.summary}"</p>
                    <div className="mt-3 pt-3 border-t border-slate-100 text-slate-700 leading-relaxed font-sans bg-white p-2.5 rounded-lg border">
                      {kb.content}
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* FAQs sidebar */}
          <div className="md:col-span-1 bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
            <h3 className="font-bold text-slate-800 flex items-center space-x-1.5 font-mono text-xs uppercase tracking-wider">
              <HelpCircle className="h-4 w-4 text-sky-500" />
              <span>Standard FAQs</span>
            </h3>

            <div className="space-y-4">
              {faqs.map((f, i) => (
                <div key={i} className="space-y-1">
                  <h4 className="font-bold text-slate-900">Q: {f.q}</h4>
                  <p className="text-slate-500 leading-relaxed">A: {f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUPPORT SUBTAB: ANNOUNCEMENTS */}
      {supSubTab === 'announcements' && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
          <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider">
            Broadcast System Alerts
          </h3>

          <div className="space-y-4">
            {announcements.map((ann) => (
              <div key={ann.id} className="p-4 rounded-xl border border-amber-100 bg-amber-50/30 flex items-start space-x-3">
                <Megaphone className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-950 text-sm">{ann.title}</h4>
                  <p className="text-slate-700 mt-1.5 leading-relaxed">{ann.content}</p>
                  <div className="mt-3 text-[10px] text-slate-400">
                    Target: <strong className="text-slate-500">{ann.audience}</strong> · Posted: {ann.createdAt}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RAISE TICKET MODAL */}
      {showTicketModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center space-x-2">
              <LifeBuoy className="h-5 w-5 text-sky-600" />
              <span>Raise Support Ticket</span>
            </h3>
            <form onSubmit={handleTicketSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Customer Full Name</label>
                <input
                  type="text"
                  required
                  value={custName}
                  onChange={e => setCustName(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full border border-slate-200 rounded-xl p-2.5"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Subject Description</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={e => setSubject(e.target.value)}
                  placeholder="e.g. Minor moisture detected under laundry valve"
                  className="w-full border border-slate-200 rounded-xl p-2.5"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2"
                  >
                    <option value="Leakage Alert">Leakage Alert</option>
                    <option value="System Malfunction">System Malfunction</option>
                    <option value="Filter Change Required">Filter Change Required</option>
                    <option value="Billing Dispute">Billing Dispute</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Case Priority</label>
                  <select
                    value={priority}
                    onChange={e => setPriority(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2"
                  >
                    <option value="Low">Low (General)</option>
                    <option value="Medium">Medium (Preventative)</option>
                    <option value="High">High (Dispatched)</option>
                    <option value="Critical">Critical (Flood Outage)</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowTicketModal(false)}
                  className="px-4 py-2 text-slate-500 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-sky-600 text-white rounded-xl font-bold"
                >
                  Create Case
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
