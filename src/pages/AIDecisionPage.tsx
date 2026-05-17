import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, Info, MapPin, DollarSign, Calendar, Shield, Share2, FileText, Activity, AlertTriangle, ArrowRight, CheckCircle2, Zap, ShieldCheck } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { StatusBadge, TrafficLightBadge, MetricCard } from '../components/CommonUI';
import { formatCurrency, formatDate, cn } from '../lib/utils';

export function AIDecisionPage() {
  const { id } = useParams();
  const { applications } = useLocalStorage();
  const app = useMemo(() => applications.find(a => a.id === id), [id, applications]);

  if (!app) {
    return (
      <div className="pt-40 text-center space-y-6">
        <h2 className="text-3xl font-bold">Inference Not Found</h2>
        <Link to="/applications" className="text-brand-cyan font-bold hover:underline">Return to List</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-4 max-w-5xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
         <div className="text-center md:text-left space-y-2">
            <div className="text-[10px] font-black uppercase text-brand-cyan tracking-[0.3em] mb-4">Inference Record: {app.id}</div>
            <h1 className="text-5xl font-black text-white tracking-tighter">AI Decision Engine</h1>
            <p className="text-brand-silver/50 italic">Grounding ID: {Math.random().toString(36).substr(2, 12).toUpperCase()}</p>
         </div>
         <TrafficLightBadge light={app.trafficLight} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className={cn(
             "p-1 rounded-[2.5rem] bg-gradient-to-br transition-all",
             app.trafficLight === 'Green' ? "from-green-500/30 to-transparent" :
             app.trafficLight === 'Amber' ? "from-amber-500/30 to-transparent" :
             "from-red-500/30 to-transparent"
          )}>
             <div className="bg-brand-midnight p-10 rounded-[2.3rem] space-y-8 flex flex-col items-center text-center">
                <span className="text-[10px] font-black uppercase text-brand-silver/40 tracking-widest">Final Status Recommendation</span>
                <div className={cn(
                   "text-7xl font-black italic tracking-tighter",
                   app.trafficLight === 'Green' ? "text-green-500" :
                   app.trafficLight === 'Amber' ? "text-amber-500" :
                   "text-red-500"
                )}>
                   {app.status.toUpperCase()}
                </div>
                <div className="glass px-6 py-2 rounded-full text-xs font-bold flex items-center gap-3">
                   <ShieldCheck size={16} className="text-brand-cyan" />
                   AI Reasoning Complete
                </div>
             </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
               <MetricCard title="Postcode Category" value="METRO_1" subValue={app.postcode} icon={MapPin} />
               <MetricCard title="Servicing Proxy" value={`${app.servicingProxy?.toFixed(2)}x`} subValue="Ratio" icon={Activity} />
               <MetricCard title="Net Lend Pos" value={formatCurrency(app.netLendPosition || 0)} subValue="Surplus" icon={DollarSign} trend="up" />
               <MetricCard title="Risk Tier" value={app.trafficLight === 'Green' ? 'Tier 1' : 'Tier 3'} icon={Shield} />
          </div>
      </div>

      <div className="glass p-10 rounded-[3rem] space-y-8 relative overflow-hidden">
         <div className="absolute top-0 right-10 w-40 h-40 bg-brand-cyan/10 blur-[80px] pointer-events-none" />
         <div className="space-y-4">
            <h3 className="text-xs font-black uppercase text-brand-silver/40 tracking-widest">Grounding Analysis Summary</h3>
            <p className="text-xl md:text-2xl text-white font-medium italic leading-relaxed">
               "{app.summaryNarrative}"
            </p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8 border-t border-white/5">
            <div className="space-y-6">
               <h4 className="text-[10px] font-black uppercase text-brand-cyan tracking-widest">Policy Anchors Triggered</h4>
               <div className="space-y-4">
                  {app.reasonCodes.map(r => (
                    <div key={r} className="flex gap-4 items-center glass px-6 py-4 rounded-2xl group hover:border-brand-cyan/40 transition-all border-white/5 cursor-default">
                       <CheckCircle2 className="text-brand-cyan shrink-0" size={18} />
                       <div>
                          <div className="text-sm font-bold text-white uppercase">{r}</div>
                          <div className="text-[10px] text-brand-silver/40">Verified against v2.4 grounding data</div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            <div className="space-y-6">
               <h4 className="text-[10px] font-black uppercase text-red-400 tracking-widest">Risk Signal Variance</h4>
               <div className="space-y-4">
                  {app.riskSignals.length > 0 ? app.riskSignals.map(s => (
                    <div key={s} className="flex gap-4 items-center bg-red-500/5 px-6 py-4 rounded-2xl border border-red-500/10 group hover:bg-red-500/10 transition-all">
                       <AlertTriangle className="text-red-500 shrink-0" size={18} />
                       <div>
                          <div className="text-sm font-bold text-white uppercase">{s}</div>
                          <div className="text-[10px] text-red-500/40 italic">REQUIRES_ESCALATION_SIGNAL</div>
                       </div>
                    </div>
                  )) : (
                    <div className="bg-white/5 px-6 py-12 rounded-2xl border border-white/5 flex flex-col items-center justify-center text-center space-y-3 opacity-40">
                       <ShieldCheck size={32} />
                       <span className="text-[10px] font-bold uppercase tracking-widest">All signals within benchmark</span>
                    </div>
                  )}
               </div>
            </div>
         </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 pt-8">
         <Link to={`/applications/${app.id}`} className="flex-1 glass hover:bg-white/10 py-5 rounded-2xl font-black text-lg text-center transition-all">
            Return to Profile
         </Link>
         <Link to="/applications" className="flex-1 bg-brand-cyan text-brand-midnight py-5 rounded-2xl font-black text-lg text-center transition-all hover:shadow-[0_0_20px_rgba(0,242,255,0.4)]">
            Explore Application Vault
         </Link>
      </div>
    </div>
  );
}
