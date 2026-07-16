/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Sparkles, 
  Mic, 
  Square, 
  Play, 
  Clock, 
  Volume2, 
  Trash2, 
  Send, 
  ClipboardCheck, 
  CheckCircle, 
  Activity, 
  MapPin, 
  Beaker, 
  CornerDownRight, 
  ArrowRight,
  User,
  Wrench,
  Droplets,
  Zap,
  Check
} from 'lucide-react';
import { Lead, Technician, Job } from '../types';

interface AIControlHubProps {
  leads: Lead[];
  technicians: Technician[];
  jobs: Job[];
}

interface VoiceMemo {
  id: string;
  technicianName: string;
  jobNo: string;
  title: string;
  transcript: string;
  timestamp: string;
  duration: string;
  aiProcessed: boolean;
  aiResults?: {
    summary: string;
    actionItems: string[];
    followUpInDays: number;
    materialsUsed: string[];
  };
}

export default function AIControlHub({ leads, technicians, jobs }: AIControlHubProps) {
  const [aiSubTab, setAiSubTab] = useState<'water' | 'crm' | 'voice'>('water');

  // --- 1. AI Water Report States ---
  const [suburb, setSuburb] = useState('Parramatta');
  const [state, setState] = useState('NSW');
  const [tds, setTds] = useState(180);
  const [ph, setPh] = useState(7.2);
  const [chlorine, setChlorine] = useState(0.8);
  const [hardness, setHardness] = useState(110);
  const [waterReport, setWaterReport] = useState<any>(null);
  const [waterLoading, setWaterLoading] = useState(false);

  // --- 2. AI Lead Pitch States ---
  const [selectedLeadId, setSelectedLeadId] = useState('');
  const [leadAnalysis, setLeadAnalysis] = useState<any>(null);
  const [pitchLoading, setPitchLoading] = useState(false);
  const [copiedPitch, setCopiedPitch] = useState(false);

  // --- 3. Voice Memos States ---
  const [voiceMemos, setVoiceMemos] = useState<VoiceMemo[]>([
    {
      id: 'MEMO-1',
      technicianName: 'Liam Walker',
      jobNo: 'JOB-201',
      title: 'Post-Install Quality Check',
      transcript: 'Successfully completed the OXY RICH RO upgrade at Queen St. The incoming TDS before installation was 280 ppm. Post-membrane flush and chemical validation, the pure water TDS reads exceptionally well at 18 ppm. The customer reported high satisfaction with the water taste. Standard filter flush is complete.',
      timestamp: 'Today, 2:15 PM',
      duration: '0:42',
      aiProcessed: true,
      aiResults: {
        summary: "OXY RICH RO system successfully upgraded at Queen St, reducing raw water TDS from 280 ppm to 18 ppm.",
        actionItems: [
          "Flush the primary RO membrane line for an additional 2 minutes upon next visit",
          "Conduct pressure baseline check at next servicing",
          "Ensure secondary cartridge replacement logged for 6-month cycle"
        ],
        followUpInDays: 180,
        materialsUsed: ["OXY RICH RO membrane", "5-micron sediment pre-filter"]
      }
    },
    {
      id: 'MEMO-2',
      technicianName: 'Ethan Fletcher',
      jobNo: 'JOB-202',
      title: 'Routine Hard Water Audit',
      transcript: 'Did the routine servicing on the Whole House Water filtration system here in Box Hill. Hardness is quite high, reading around 210 mg/L. Scale buildup is visible in the customer boiler. Flushed the carbon block filter. Advised customer on a water softener setup to pair with their Whole House system.',
      timestamp: 'Yesterday, 11:30 AM',
      duration: '0:55',
      aiProcessed: false
    }
  ]);

  const [recording, setRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [recordingTimerId, setRecordingTimerId] = useState<any>(null);
  const [selectedTech, setSelectedTech] = useState('');
  const [selectedJobNo, setSelectedJobNo] = useState('');
  const [customMemoText, setCustomMemoText] = useState('');
  const [recordingSuccess, setRecordingSuccess] = useState(false);
  const [transcribingId, setTranscribingId] = useState<string | null>(null);

  // --- Preset Voice Logs for easy quick-add ---
  const voicePresets = [
    {
      technicianName: 'Liam Walker',
      title: 'Emergency Leak Dispatch Notes',
      transcript: 'Responded to an emergency leak call in Sydney suburb. Replaced a ruptured brass elbow joint on the main water line feeding the reverse osmosis unit. Restored normal flow and tested system pressure under static load at 450 kPa. Standard carbon block flush carried out.'
    },
    {
      technicianName: 'Sarah Jenkins',
      title: 'Whole House Sand Filter Servicing',
      transcript: 'Serviced the Whole House triple carbon filtration unit. Pressure drop was elevated at 120 kPa. Conducted complete 15-minute backwash cycle. Re-tested flow rate at 22 L/min. Water quality balance is stable. Hardness reads 90 mg/L.'
    }
  ];

  // Run AI Suburb Water Analysis
  const handleAnalyzeWater = async () => {
    setWaterLoading(true);
    try {
      const res = await fetch('/api/ai/water-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ suburb, state, tds, ph, chlorine, hardness })
      });
      const data = await res.json();
      setWaterReport(data);
    } catch (err) {
      console.error(err);
    } finally {
      setWaterLoading(false);
    }
  };

  // Run AI Lead Strategist
  const handleAnalyzeLead = async () => {
    if (!selectedLeadId) return;
    const lead = leads.find(l => l.id === selectedLeadId);
    if (!lead) return;

    setPitchLoading(true);
    setCopiedPitch(false);
    try {
      const res = await fetch('/api/ai/analyze-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: lead.customerName,
          productOfInterest: lead.productOfInterest,
          propertyAddress: lead.propertyAddress,
          estimatedValue: lead.estimatedValue,
          notes: "Requires premium high-output filtration setup."
        })
      });
      const data = await res.json();
      setLeadAnalysis(data);
    } catch (err) {
      console.error(err);
    } finally {
      setPitchLoading(false);
    }
  };

  // Start simulated recording
  const startRecording = () => {
    if (!selectedTech) {
      alert("Please assign a technician before recording.");
      return;
    }
    setRecording(true);
    setRecordingTime(0);
    setRecordingSuccess(false);
    const interval = setInterval(() => {
      setRecordingTime(prev => prev + 1);
    }, 1000);
    setRecordingTimerId(interval);
  };

  // Stop simulated recording and add memo
  const stopRecording = () => {
    clearInterval(recordingTimerId);
    setRecording(false);
    
    // Auto-generate some simulated Plumber transcript notes if none provided
    const transcriptText = customMemoText.trim() || "Completed comprehensive dual-cartridge filter replacement. Re-calibrated the high-pressure auto shutoff valve. Pre-membrane water TDS was 210 ppm, now verified pure output at 12 ppm. All fittings tested dry with zero leaks.";
    
    const newMemo: VoiceMemo = {
      id: `MEMO-${Date.now()}`,
      technicianName: selectedTech,
      jobNo: selectedJobNo || 'JOB-TBD',
      title: 'Technician Field Notes',
      transcript: transcriptText,
      timestamp: 'Just now',
      duration: `0:${recordingTime.toString().padStart(2, '0')}`,
      aiProcessed: false
    };

    setVoiceMemos(prev => [newMemo, ...prev]);
    setCustomMemoText('');
    setRecordingSuccess(true);
    setTimeout(() => setRecordingSuccess(false), 4000);
  };

  // Run AI speech analysis
  const runAiTranscriptAnalysis = async (memoId: string) => {
    setTranscribingId(memoId);
    const memo = voiceMemos.find(m => m.id === memoId);
    if (!memo) return;

    try {
      const res = await fetch('/api/ai/transcribe-memo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: memo.transcript,
          technicianName: memo.technicianName,
          jobNo: memo.jobNo
        })
      });
      const data = await res.json();
      setVoiceMemos(prev => prev.map(m => {
        if (m.id === memoId) {
          return { ...m, aiProcessed: true, aiResults: data };
        }
        return m;
      }));
    } catch (err) {
      console.error(err);
    } finally {
      setTranscribingId(null);
    }
  };

  // Copy email pitch to clipboard
  const copyPitchToClipboard = () => {
    if (!leadAnalysis?.salesPitch) return;
    navigator.clipboard.writeText(leadAnalysis.salesPitch);
    setCopiedPitch(true);
    setTimeout(() => setCopiedPitch(false), 2000);
  };

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <Sparkles className="h-5 w-5 text-brand-gold-500 animate-spin" />
            <h2 className="text-base font-black text-slate-900 tracking-tight">AHWF Gemini AI & Voice Memo Hub</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Server-side AI dispatch automation, localized chemical water profiles, and contractor audio transcribers.
          </p>
        </div>

        {/* Tab row */}
        <div className="flex bg-slate-200/60 p-1 rounded-xl text-[11px] font-bold self-start md:self-auto">
          <button
            onClick={() => setAiSubTab('water')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center space-x-1 ${aiSubTab === 'water' ? 'bg-[#0151aa] text-white' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <Beaker className="h-3.5 w-3.5" />
            <span>Chemical water analyzer</span>
          </button>
          <button
            onClick={() => setAiSubTab('crm')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center space-x-1 ${aiSubTab === 'crm' ? 'bg-[#0151aa] text-white' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <Zap className="h-3.5 w-3.5" />
            <span>AI Lead Strategist</span>
          </button>
          <button
            onClick={() => setAiSubTab('voice')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center space-x-1 ${aiSubTab === 'voice' ? 'bg-[#0151aa] text-white' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <Mic className="h-3.5 w-3.5" />
            <span>Plumber Voice Memos</span>
          </button>
        </div>
      </div>

      {/* --- TAB 1: CHEMICAL WATER ANALYZER --- */}
      {aiSubTab === 'water' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
          {/* Controls form */}
          <div className="bg-white p-5 rounded-2xl border border-slate-150 lg:col-span-5 space-y-4">
            <h3 className="font-extrabold text-slate-800 text-sm flex items-center space-x-1.5">
              <Droplets className="h-4.5 w-4.5 text-[#0151aa]" />
              <span>Water Quality Telemetry Input</span>
            </h3>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] text-slate-400 uppercase font-bold font-mono mb-1">Target Suburb</label>
                <input
                  type="text"
                  value={suburb}
                  onChange={e => setSuburb(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl p-2 focus:border-brand-blue-500 text-slate-800 font-medium"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 uppercase font-bold font-mono mb-1">State / Region</label>
                <select
                  value={state}
                  onChange={e => setState(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl p-2 focus:border-brand-blue-500 text-slate-800 font-medium"
                >
                  <option value="NSW">NSW (New South Wales)</option>
                  <option value="VIC">VIC (Victoria)</option>
                  <option value="QLD">QLD (Queensland)</option>
                  <option value="WA">WA (Western Australia)</option>
                  <option value="SA">SA (South Australia)</option>
                  <option value="TAS">TAS (Tasmania)</option>
                </select>
              </div>
            </div>

            <div className="space-y-3.5">
              <div>
                <div className="flex justify-between font-mono font-bold text-slate-500 text-[10px] mb-1">
                  <span>TOTAL DISSOLVED SOLIDS (TDS)</span>
                  <span className="text-slate-800">{tds} ppm</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="600"
                  value={tds}
                  onChange={e => setTds(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#0151aa]"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono font-bold text-slate-500 text-[10px] mb-1">
                  <span>PH LEVEL</span>
                  <span className="text-slate-800">{ph} pH</span>
                </div>
                <input
                  type="range"
                  min="5.0"
                  max="9.5"
                  step="0.1"
                  value={ph}
                  onChange={e => setPh(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#0151aa]"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono font-bold text-slate-500 text-[10px] mb-1">
                  <span>FREE CHLORINE</span>
                  <span className="text-slate-800">{chlorine} mg/L</span>
                </div>
                <input
                  type="range"
                  min="0.0"
                  max="3.0"
                  step="0.1"
                  value={chlorine}
                  onChange={e => setChlorine(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#0151aa]"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono font-bold text-slate-500 text-[10px] mb-1">
                  <span>WATER HARDNESS (CaCO3)</span>
                  <span className="text-slate-800">{hardness} mg/L</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="350"
                  value={hardness}
                  onChange={e => setHardness(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#0151aa]"
                />
              </div>
            </div>

            <button
              onClick={handleAnalyzeWater}
              disabled={waterLoading}
              className="w-full bg-[#0151aa] hover:bg-[#004da1] text-white font-black py-3 rounded-xl shadow-xs flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-50 transition"
            >
              {waterLoading ? (
                <span className="flex items-center space-x-2">
                  <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                  <span>Consulting Chemical AI Engine...</span>
                </span>
              ) : (
                <>
                  <Sparkles className="h-4.5 w-4.5 text-brand-gold-300" />
                  <span>Generate Suburb Water Profile</span>
                </>
              )}
            </button>
          </div>

          {/* AI Response Display */}
          <div className="lg:col-span-7 flex flex-col h-full justify-between">
            {waterReport ? (
              <div className="bg-white rounded-2xl border border-slate-150 p-6 space-y-4 animate-scale-up flex-1">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm flex items-center space-x-1.5">
                      <Beaker className="h-4.5 w-4.5 text-brand-gold-500" />
                      <span>Chemical Analysis: {suburb}, {state}</span>
                    </h4>
                    <span className="text-[10px] text-slate-400 font-mono">Telemetry Evaluation Processed</span>
                  </div>
                  <span className={`px-3 py-1 rounded-full font-bold text-[10px] uppercase font-mono ${
                    waterReport.status?.includes('Perfect') || waterReport.status?.includes('Optimal') || waterReport.status?.includes('Balanced')
                      ? 'bg-emerald-100 text-emerald-800' 
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {waterReport.status || "Evaluated"}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-700 text-[11px] leading-relaxed">
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
                    <span className="font-bold text-slate-900 block font-mono text-[9px] uppercase tracking-wider">TDS Assessment</span>
                    <p>{waterReport.tdsAssessment}</p>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
                    <span className="font-bold text-slate-900 block font-mono text-[9px] uppercase tracking-wider">pH Corrosive Risk</span>
                    <p>{waterReport.phAssessment}</p>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
                    <span className="font-bold text-slate-900 block font-mono text-[9px] uppercase tracking-wider">Chlorine Evaluation</span>
                    <p>{waterReport.chlorineAssessment}</p>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
                    <span className="font-bold text-slate-900 block font-mono text-[9px] uppercase tracking-wider">Hardness Scaling</span>
                    <p>{waterReport.hardnessAssessment}</p>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4 space-y-3">
                  <div className="flex items-start space-x-2">
                    <div className="p-1 bg-[#0151aa]/10 text-[#0151aa] rounded-lg mt-0.5">
                      <Wrench className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="font-extrabold text-slate-900 block text-xs">Recommended Aussie Home Water Rig</span>
                      <p className="text-slate-600 mt-0.5">{waterReport.systemRecommendation}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-2">
                    <div className="p-1 bg-emerald-50 text-emerald-600 rounded-lg mt-0.5">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="font-extrabold text-slate-900 block text-xs">Standard Cartridge Change Schedule</span>
                      <p className="text-slate-600 mt-0.5">{waterReport.maintenanceSchedule}</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="border border-dashed border-slate-300 rounded-2xl flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-400">
                <Beaker className="h-10 w-10 text-slate-300 mb-2.5 animate-bounce" />
                <h4 className="font-bold text-slate-700">Awaiting Telemetry Data</h4>
                <p className="text-[11px] max-w-xs mt-1">
                  Adjust local dissolved solids, chlorine levels, pH, and hardness, then submit to request a custom chemical filtration report from Gemini AI.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- TAB 2: AI LEAD STRATEGIST --- */}
      {aiSubTab === 'crm' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
          {/* Controls */}
          <div className="bg-white p-5 rounded-2xl border border-slate-150 lg:col-span-5 space-y-4">
            <h3 className="font-extrabold text-slate-800 text-sm flex items-center space-x-1.5">
              <Zap className="h-4.5 w-4.5 text-brand-gold-500" />
              <span>Select Pipeline Prospect</span>
            </h3>

            <div>
              <label className="block text-[10px] text-slate-400 uppercase font-bold font-mono mb-1.5">Select Lead Profile</label>
              <select
                value={selectedLeadId}
                onChange={e => setSelectedLeadId(e.target.value)}
                className="w-full border border-slate-200 rounded-xl p-3 focus:border-brand-blue-500 text-slate-800 font-semibold"
              >
                <option value="">-- Choose Pipeline Lead --</option>
                {leads.map(l => (
                  <option key={l.id} value={l.id}>{l.customerName} · Interested in {l.productOfInterest || 'General Purifier'}</option>
                ))}
              </select>
            </div>

            {selectedLeadId && (
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1">
                <span className="font-bold text-slate-400 text-[9px] font-mono uppercase">Current Deal Details</span>
                {(() => {
                  const lead = leads.find(l => l.id === selectedLeadId);
                  if (!lead) return null;
                  return (
                    <div className="space-y-1 text-slate-700">
                      <p><strong>Name:</strong> {lead.customerName}</p>
                      <p><strong>Product:</strong> {lead.productOfInterest}</p>
                      <p><strong>Region/Address:</strong> {lead.propertyAddress}</p>
                      <p><strong>Deal Value:</strong> <span className="font-mono font-bold text-slate-900">${lead.estimatedValue}</span></p>
                    </div>
                  );
                })()}
              </div>
            )}

            <button
              onClick={handleAnalyzeLead}
              disabled={pitchLoading || !selectedLeadId}
              className="w-full bg-[#0151aa] hover:bg-[#004da1] text-white font-black py-3 rounded-xl shadow-xs flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {pitchLoading ? (
                <span className="flex items-center space-x-2">
                  <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                  <span>Synthesizing Deal Intelligence...</span>
                </span>
              ) : (
                <>
                  <Sparkles className="h-4.5 w-4.5 text-brand-gold-300" />
                  <span>Analyze Lead & Generate Pitch</span>
                </>
              )}
            </button>
          </div>

          {/* Result Output */}
          <div className="lg:col-span-7">
            {leadAnalysis ? (
              <div className="bg-white rounded-2xl border border-slate-150 p-6 space-y-4 animate-scale-up">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm flex items-center space-x-1.5">
                      <Sparkles className="h-4.5 w-4.5 text-brand-gold-500" />
                      <span>AI Deal Assessment profile</span>
                    </h4>
                    <span className="text-[10px] text-slate-400 font-mono">Gemini-3.5-Flash Insights Complete</span>
                  </div>
                </div>

                <div className="space-y-3 text-slate-700">
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                    <span className="font-bold text-[#0151aa] block font-mono text-[9px] uppercase tracking-wider mb-0.5">Suburb Water Forecast</span>
                    <p className="text-[11px] font-medium leading-relaxed">{leadAnalysis.waterQualityForecast}</p>
                  </div>

                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                    <span className="font-bold text-[#0151aa] block font-mono text-[9px] uppercase tracking-wider mb-0.5">Aussie Home Water Technical Advice</span>
                    <p className="text-[11px] font-medium leading-relaxed">{leadAnalysis.recommendation}</p>
                  </div>

                  <div className="p-3 bg-indigo-50/50 border border-indigo-100/50 rounded-xl space-y-2 relative">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-indigo-950 block font-mono text-[9px] uppercase tracking-wider">Generated Aussie Pitch Email Copy</span>
                      <button
                        onClick={copyPitchToClipboard}
                        className="bg-white border border-indigo-200 text-indigo-800 hover:bg-indigo-50 font-bold px-2 py-1 rounded text-[9px] flex items-center space-x-1"
                      >
                        {copiedPitch ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <ClipboardCheck className="h-3 w-3 text-indigo-600" />
                            <span>Copy Pitch</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="text-[10px] font-mono bg-white p-3 border border-slate-100 rounded-lg overflow-x-auto whitespace-pre-wrap max-h-48 text-slate-700 leading-relaxed">
                      {leadAnalysis.salesPitch}
                    </pre>
                  </div>
                </div>
              </div>
            ) : (
              <div className="border border-dashed border-slate-300 rounded-2xl h-full min-h-[220px] flex flex-col items-center justify-center p-8 text-center text-slate-400">
                <Zap className="h-10 w-10 text-slate-300 mb-2.5" />
                <h4 className="font-bold text-slate-700">Prospect Intelligence</h4>
                <p className="text-[11px] max-w-xs mt-1">
                  Choose a lead from the dropdown and request analysis. The AI strategist will compile technical suburb considerations, system pairings, and draft a tailored Australian sales pitch.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- TAB 3: PLUMBER VOICE MEMOS --- */}
      {aiSubTab === 'voice' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
          {/* Controls - record a mock memo */}
          <div className="bg-white p-5 rounded-2xl border border-slate-150 lg:col-span-5 space-y-4">
            <h3 className="font-extrabold text-slate-800 text-sm flex items-center space-x-1.5">
              <Mic className="h-4.5 w-4.5 text-rose-500 animate-pulse" />
              <span>Simulate Contractor Voice Logger</span>
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] text-slate-400 uppercase font-bold font-mono mb-1">Contractor Plumber</label>
                <select
                  value={selectedTech}
                  onChange={e => setSelectedTech(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl p-2 text-slate-800 font-semibold"
                >
                  <option value="">-- Choose Tech --</option>
                  {technicians.map(t => (
                    <option key={t.id} value={t.name}>{t.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 uppercase font-bold font-mono mb-1">Assigned Dispatch</label>
                <select
                  value={selectedJobNo}
                  onChange={e => setSelectedJobNo(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl p-2 text-slate-800 font-semibold font-mono"
                >
                  <option value="">-- Choose Job --</option>
                  {jobs.slice(0, 5).map(j => (
                    <option key={j.id} value={j.jobNo}>{j.jobNo} · {j.customerName}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] text-slate-400 uppercase font-bold font-mono mb-1">Speech Notes Transcript (Optional)</label>
              <textarea
                value={customMemoText}
                onChange={e => setCustomMemoText(e.target.value)}
                placeholder="Leave blank to use pre-compiled high-purity filter maintenance notes, or type custom plumber spoken remarks here."
                rows={3}
                className="w-full border border-slate-200 rounded-xl p-2.5 focus:border-brand-blue-500 text-slate-800 leading-normal"
              />
            </div>

            {/* Simulated preset quick loaders */}
            <div className="space-y-1.5">
              <span className="block text-[9px] uppercase font-bold font-mono text-slate-400">Load Spoken Notes Preset</span>
              <div className="flex gap-2">
                {voicePresets.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSelectedTech(preset.technicianName);
                      setCustomMemoText(preset.transcript);
                    }}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-2.5 py-1 rounded-lg text-[9px] text-left truncate flex-1"
                  >
                    {preset.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Recorder Action Box */}
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-center justify-between">
              {recording ? (
                <div className="flex items-center space-x-3 w-full">
                  <div className="h-6 w-6 rounded-full bg-rose-600 animate-ping shrink-0" />
                  <div className="flex-1">
                    <span className="text-[10px] text-rose-600 font-extrabold block">RECORDING AUDIO DIRECTLY...</span>
                    {/* Visual Audio Waveform Simulation */}
                    <div className="flex items-end space-x-1.5 h-6 mt-1 overflow-hidden">
                      <div className="w-1 bg-rose-500 h-2 animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-1 bg-rose-500 h-5 animate-bounce" style={{ animationDelay: '0.3s' }} />
                      <div className="w-1 bg-rose-500 h-3 animate-bounce" style={{ animationDelay: '0.2s' }} />
                      <div className="w-1 bg-rose-500 h-6 animate-bounce" style={{ animationDelay: '0.5s' }} />
                      <div className="w-1 bg-rose-500 h-1 animate-bounce" style={{ animationDelay: '0.4s' }} />
                      <div className="w-1 bg-rose-500 h-4 animate-bounce" style={{ animationDelay: '0.6s' }} />
                    </div>
                  </div>
                  <button
                    onClick={stopRecording}
                    className="bg-slate-800 text-white font-bold px-3 py-2 rounded-xl text-[10px] flex items-center space-x-1 hover:bg-slate-900 cursor-pointer"
                  >
                    <Square className="h-3 w-3 fill-white" />
                    <span>Stop ({recordingTime}s)</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between w-full">
                  <div className="space-y-0.5">
                    <span className="font-bold text-slate-800 block">Digital Plumber Voice Logger</span>
                    <span className="text-[10px] text-slate-400 block">Record field memo for instant CRM integration.</span>
                  </div>
                  <button
                    onClick={startRecording}
                    className="bg-rose-600 hover:bg-rose-700 text-white font-black px-4 py-2.5 rounded-xl flex items-center space-x-1 shadow-sm shadow-rose-900/10 cursor-pointer"
                  >
                    <Mic className="h-3.5 w-3.5 fill-white" />
                    <span>Start Recording</span>
                  </button>
                </div>
              )}
            </div>

            {recordingSuccess && (
              <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 p-2.5 rounded-xl font-semibold text-center text-[10px]">
                ✓ Voice memo recorded & registered! AI speech transcriber is now ready to extract action list.
              </div>
            )}
          </div>

          {/* List of memos */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-extrabold text-slate-800 text-sm flex items-center space-x-1.5">
              <Volume2 className="h-4.5 w-4.5 text-brand-blue-500" />
              <span>Plumber Voice Logs Database</span>
            </h3>

            <div className="space-y-4 max-h-[440px] overflow-y-auto pr-1">
              {voiceMemos.map(memo => (
                <div key={memo.id} className="bg-white rounded-2xl border border-slate-150 p-4.5 space-y-3.5">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-black text-slate-900 text-xs">{memo.title}</span>
                        <span className="text-[9px] font-bold font-mono px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
                          {memo.jobNo}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                        Recorded by <strong className="text-slate-600">{memo.technicianName}</strong> · {memo.timestamp} · {memo.duration} duration
                      </p>
                    </div>

                    {!memo.aiProcessed && (
                      <button
                        onClick={() => runAiTranscriptAnalysis(memo.id)}
                        disabled={transcribingId === memo.id}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-black px-3 py-1.5 rounded-lg text-[10px] flex items-center space-x-1 cursor-pointer disabled:opacity-50"
                      >
                        {transcribingId === memo.id ? (
                          <>
                            <span className="animate-spin h-3.5 w-3.5 border-2 border-white border-t-transparent rounded-full mr-1" />
                            <span>AI Transcribing...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-3 w-3 text-brand-gold-300 fill-brand-gold-300" />
                            <span>AI Process Notes</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                    <span className="block text-[9px] uppercase font-bold font-mono text-slate-400 mb-1">Spoken Voice Transcript</span>
                    <p className="text-slate-700 italic text-[11px] leading-relaxed">"{memo.transcript}"</p>
                  </div>

                  {memo.aiProcessed && memo.aiResults && (
                    <div className="bg-emerald-50/40 border border-emerald-100 rounded-xl p-4.5 space-y-3 animate-scale-up">
                      <div className="flex justify-between items-center border-b border-emerald-100 pb-2">
                        <span className="font-extrabold text-emerald-950 font-mono text-[9px] uppercase tracking-wider flex items-center space-x-1">
                          <CheckCircle className="h-3.5 w-3.5 text-emerald-600" />
                          <span>AI Transcribed Insights & Action Items</span>
                        </span>
                        <span className="text-[9px] text-emerald-800 font-mono font-bold">Standard SLA Follow-up: {memo.aiResults.followUpInDays} Days</span>
                      </div>

                      <div className="space-y-1">
                        <span className="font-bold text-slate-800 text-[10px] block font-mono">Operations Summary:</span>
                        <p className="text-slate-600 text-[11px] leading-relaxed">{memo.aiResults.summary}</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1 text-[11px]">
                        <div>
                          <span className="font-bold text-slate-800 font-mono text-[10px] block mb-1">Next SLA Actions:</span>
                          <ul className="space-y-1 text-slate-600 list-disc list-inside">
                            {memo.aiResults.actionItems.map((item, index) => (
                              <li key={index} className="leading-relaxed">{item}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <span className="font-bold text-slate-800 font-mono text-[10px] block mb-1">Plumbing Materials Dispatched:</span>
                          <div className="flex flex-wrap gap-1.5 mt-1">
                            {memo.aiResults.materialsUsed.map((mat, index) => (
                              <span key={index} className="inline-flex bg-emerald-100/60 border border-emerald-200/50 text-emerald-900 font-mono font-bold text-[9px] px-2 py-0.5 rounded-md">
                                {mat}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
