import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, Info, MapPin, DollarSign, Calendar, Shield, Share2, FileText, Activity, AlertTriangle, ArrowRight } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { StatusBadge, TrafficLightBadge } from '../components/CommonUI';
import { formatCurrency, formatDate, cn } from '../lib/utils';

export function ApplicationDetailsPage() {
  const { id } = useParams();
  const { applications, auditLogs } = useLocalStorage();
  const app = applications.find(a => a.id === id);
  const relatedLogs = auditLogs.filter(l => l.applicationId === id);

  if (!app) {
    return (
      <div className="pt-40 text-center space-y-6">
        <h2 className="text-3xl font-bold">Application Not Found</h2>
        <Link to="/applications" className="text-brand-cyan font-bold hover:underline">Return to List</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start gap-6">
        <div className="space-y-4">
          <Link to="/applications" className="inline-flex items-center gap-2 text-xs font-bold text-brand-silver/40 hover:text-brand-cyan transition-colors">
            <ChevronLeft size={16} /> BACK TO APPLICATIONS
          </Link>
          <div className="space-y-1">
            <div className="flex items-center gap-4">
               <h1 className="text-4xl font-black text-white tracking-tighter">{app.applicantName}</h1>
               <TrafficLightBadge light={app.trafficLight} />
            </div>
            <p className="text-brand-silver/30 font-mono text-sm">{app.id} • Submitted {formatDate(app.dateSubmitted)}</p>
          </div>
        </div>
        
        <div className="flex gap-4">
           <Link to={`/decision/${app.id}`} className="bg-brand-cyan text-brand-midnight px-6 py-3 rounded-2xl font-black flex items-center gap-2 hover:shadow-[0_0_20px_rgba(0,242,255,0.4)] transition-all">
             <Activity size={18} /> Run AI Assessment
           </Link>
           <button className="glass px-6 py-3 rounded-2xl font-black flex items-center gap-2 hover:bg-white/10 transition-all">
             <Share2 size={18} /> Export
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
           {/* Summary Status Section */}
           <div className="glass p-8 rounded-[2rem] border-white/5 flex flex-wrap gap-8">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-brand-silver/30 tracking-widest">Calculated LVR</span>
                <div className={cn("text-3xl font-black", app.lvr > 85 ? "text-red-400" : "text-brand-cyan")}>{app.lvr}%</div>
              </div>
              <div className="w-[1px] h-12 bg-white/5" />
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-brand-silver/30 tracking-widest">Income / Debt Ratio</span>
                <div className="text-3xl font-black text-white">{(app.income / (app.liabilities || 1)).toFixed(1)}x</div>
              </div>
              <div className="w-[1px] h-12 bg-white/5" />
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-brand-silver/30 tracking-widest">Workflow State</span>
                <div className="mt-1"><StatusBadge status={app.status} /></div>
              </div>
           </div>

           {/* Detailed Data Tabs (Simplified as sections) */}
           <div className="space-y-12">
              <section className="space-y-6">
                 <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Shield size={20} className="text-brand-cyan" /> Applicant & Property Profile
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { label: "Entity Type", value: app.applicantType },
                      { label: "Entity Name", value: app.entityName || 'N/A' },
                      { label: "Gross Annual Income", value: formatCurrency(app.income) },
                      { label: "Reported Liabilities", value: formatCurrency(app.liabilities) },
                      { label: "Property Purpose", value: app.propertyPurpose },
                      { label: "Target Postcode", value: app.postcode },
                      { label: "Estimated Value", value: formatCurrency(app.propertyValue) },
                      { label: "Requested Loan", value: formatCurrency(app.loanAmount) },
                    ].map((item, i) => (
                      <div key={i} className="glass p-5 rounded-2xl flex justify-between items-center group hover:bg-white/[0.03] transition-colors">
                        <span className="text-xs font-bold text-brand-silver/40 uppercase tracking-widest">{item.label}</span>
                        <span className="text-sm font-bold text-white">{item.value}</span>
                      </div>
                    ))}
                 </div>
              </section>

              <section className="space-y-6">
                 <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Activity size={20} className="text-brand-cyan" /> Risk Signals & Narrative
                 </h3>
                 <div className="glass p-8 rounded-[2rem] space-y-6">
                    <div className="space-y-3">
                       <h4 className="text-[10px] font-black uppercase text-brand-silver/40 tracking-widest">Decision Narrative</h4>
                       <p className="text-brand-silver/60 leading-relaxed italic bg-white/5 p-6 rounded-2xl border-l-2 border-brand-cyan">
                          "{app.summaryNarrative}"
                       </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-3">
                           <h4 className="text-[10px] font-black uppercase text-brand-silver/40 tracking-widest">Risk Signals</h4>
                           <div className="flex flex-wrap gap-2">
                              {app.riskSignals.length > 0 ? app.riskSignals.map(s => (
                                <div key={s} className="px-3 py-1.5 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg text-[10px] font-bold flex items-center gap-2">
                                   <AlertTriangle size={12} /> {s}
                                </div>
                              )) : (
                                <div className="text-xs text-brand-silver/20 italic">No significant risk signals detected.</div>
                              )}
                           </div>
                        </div>
                        <div className="space-y-3">
                           <h4 className="text-[10px] font-black uppercase text-brand-silver/40 tracking-widest">Reason Codes</h4>
                           <div className="flex flex-wrap gap-2">
                              {app.reasonCodes.map(r => (
                                <div key={r} className="px-3 py-1.5 glass rounded-lg text-[10px] font-bold text-brand-cyan border-brand-cyan/20">
                                   {r}
                                </div>
                              ))}
                           </div>
                        </div>
                    </div>
                 </div>
              </section>
           </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
           <div className="glass p-8 rounded-[2rem] space-y-6">
              <h3 className="font-bold text-white uppercase tracking-widest text-[10px]">Timeline of Events</h3>
              <div className="space-y-6 relative overflow-hidden">
                 <div className="absolute top-0 bottom-0 left-[15px] w-[1px] bg-white/5" />
                 {relatedLogs.map((log, i) => (
                    <div key={log.id} className="relative flex gap-6">
                       <div className="w-8 h-8 rounded-full glass bg-brand-midnight flex items-center justify-center relative z-10 shrink-0">
                          <div className={cn("w-2 h-2 rounded-full", i === 0 ? "bg-brand-cyan animate-pulse" : "bg-white/20")} />
                       </div>
                       <div className="space-y-1">
                          <div className="text-[10px] text-brand-silver/20 font-mono">{formatDate(log.timestamp)}</div>
                          <div className="text-sm font-bold text-white">{log.action}</div>
                          <div className="text-[10px] text-brand-silver/40 uppercase tracking-widest">{log.actor} • {log.layer}</div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>

           <div className="glass p-8 rounded-[2rem] space-y-4">
              <h3 className="font-bold text-white uppercase tracking-widest text-[10px]">Clean JSON Payload</h3>
              <div className="bg-black/30 p-4 rounded-xl font-mono text-[10px] text-brand-cyan/60 overflow-hidden max-h-48 relative group">
                 <pre>{JSON.stringify(app, null, 2)}</pre>
                 <div className="absolute inset-0 bg-gradient-to-t from-brand-midnight to-transparent pointer-events-none group-hover:opacity-0 transition-opacity" />
              </div>
              <button className="w-full py-4 glass hover:bg-white/10 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2">
                 <FileText size={14} /> Download Raw JSON
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
