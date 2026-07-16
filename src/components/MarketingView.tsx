/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Megaphone, 
  Mail, 
  MessageSquare, 
  Award, 
  Send, 
  CheckCircle,
  Plus,
  TrendingUp,
  Percent
} from 'lucide-react';
import { MarketingCampaign, ReferralTracker } from '../types';

interface MarketingViewProps {
  campaigns: MarketingCampaign[];
  referrals: ReferralTracker[];
  onAddCampaign: (campaign: Omit<MarketingCampaign, 'id' | 'sentCount' | 'createdAt'>) => void;
  onApproveReferral: (refId: string) => void;
}

export default function MarketingView({
  campaigns,
  referrals,
  onAddCampaign,
  onApproveReferral
}: MarketingViewProps) {
  const [mktSubTab, setMktSubTab] = useState<'campaigns' | 'referrals'>('campaigns');
  const [showCampModal, setShowCampModal] = useState(false);

  // New Campaign State
  const [campName, setCampName] = useState('');
  const [campChannel, setCampChannel] = useState<'Email' | 'SMS' | 'WhatsApp'>('Email');
  const [campAudience, setCampAudience] = useState('All Customers');

  const handleCampSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!campName) return;
    onAddCampaign({
      name: campName,
      channel: campChannel,
      audience: campAudience,
      status: 'Scheduled'
    });
    setCampName('');
    setShowCampModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Sub tabs */}
      <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold w-max">
        <button
          onClick={() => setMktSubTab('campaigns')}
          className={`px-4 py-2 rounded-lg transition ${mktSubTab === 'campaigns' ? 'bg-white text-sky-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Marketing Campaigns
        </button>
        <button
          onClick={() => setMktSubTab('referrals')}
          className={`px-4 py-2 rounded-lg transition ${mktSubTab === 'referrals' ? 'bg-white text-sky-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Customer Referral Logs
        </button>
      </div>

      {/* MARKETING SUBTAB: CAMPAIGNS */}
      {mktSubTab === 'campaigns' && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider">
              Cross-Channel Outreach Broadcasts
            </h3>
            <button
              onClick={() => setShowCampModal(true)}
              className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-1.5 px-3 rounded-lg text-xs flex items-center space-x-1 shadow-xs transition"
            >
              <Plus className="h-4 w-4" />
              <span>Draft Campaign</span>
            </button>
          </div>

          <div className="divide-y divide-slate-100 text-xs">
            {campaigns.map((camp) => (
              <div key={camp.id} className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900 text-sm">{camp.name}</span>
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                      camp.channel === 'SMS' ? 'bg-indigo-100 text-indigo-800' :
                      camp.channel === 'WhatsApp' ? 'bg-emerald-100 text-emerald-800' : 'bg-sky-100 text-sky-800'
                    }`}>
                      {camp.channel}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">Target Audience: {camp.audience}</p>
                </div>

                <div className="flex items-center space-x-6 text-right font-mono">
                  <div>
                    <span className="text-slate-400 text-[10px] block">Broadcast Count</span>
                    <span className="font-bold text-slate-700">{camp.sentCount} Recipients</span>
                  </div>

                  {camp.openRate && (
                    <div>
                      <span className="text-slate-400 text-[10px] block">Conversion Rate</span>
                      <span className="font-bold text-sky-600 flex items-center justify-end space-x-0.5">
                        <TrendingUp className="h-3.5 w-3.5 inline text-sky-600" />
                        <span>{camp.conversionRate}%</span>
                      </span>
                    </div>
                  )}

                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    camp.status === 'Sent' ? 'bg-slate-100 text-slate-500' : 'bg-emerald-100 text-emerald-800 animate-pulse'
                  }`}>
                    {camp.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MARKETING SUBTAB: REFERRALS */}
      {mktSubTab === 'referrals' && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 overflow-hidden">
          <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider mb-4">
            Advocate Reward Verification Logs
          </h3>
          <div className="divide-y divide-slate-100 text-xs">
            {referrals.map((ref) => (
              <div key={ref.id} className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h4 className="font-bold text-slate-900">{ref.referrerName}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">Referred client: {ref.refereeName}</p>
                  <p className="text-sky-600 font-semibold flex items-center space-x-1 mt-1">
                    <Award className="h-3.5 w-3.5" />
                    <span>Reward: {ref.rewardType}</span>
                  </p>
                </div>

                <div className="flex items-center space-x-4">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    ref.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {ref.status}
                  </span>
                  {ref.status === 'Pending' && (
                    <button
                      onClick={() => onApproveReferral(ref.id)}
                      className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-3 py-1.5 rounded-lg text-[10px] transition"
                    >
                      Approve & Dispense
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* DRAFT CAMPAIGN MODAL */}
      {showCampModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center space-x-2">
              <Megaphone className="h-5 w-5 text-sky-600" />
              <span>Draft Marketing Broadcast</span>
            </h3>
            <form onSubmit={handleCampSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Campaign Headline Name</label>
                <input
                  type="text"
                  required
                  value={campName}
                  onChange={e => setCampName(e.target.value)}
                  placeholder="e.g. OXY RICH Summer Membrane Sale"
                  className="w-full border border-slate-200 rounded-xl p-2.5"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Broadcast Channel</label>
                  <select
                    value={campChannel}
                    onChange={e => setCampChannel(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2"
                  >
                    <option value="Email">Email Outreach</option>
                    <option value="SMS">Short SMS Blast</option>
                    <option value="WhatsApp">WhatsApp Interactive</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Audience Segment</label>
                  <select
                    value={campAudience}
                    onChange={e => setCampAudience(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2"
                  >
                    <option value="All Customers">All Installed Customers</option>
                    <option value="Inactive Customers">Inactive (No service 1yr)</option>
                    <option value="Pending Leads">Unwon Cold Leads</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCampModal(false)}
                  className="px-4 py-2 text-slate-500 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-sky-600 text-white rounded-xl font-bold"
                >
                  Schedule Broadcast
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
