import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, Target, Star, ChevronRight } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { cn } from '../lib/utils';

export function LenderMatchPage() {
  const { lenders } = useLocalStorage();

  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto space-y-12">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-5xl font-black text-white tracking-tighter">Lender Suitability Matrix</h1>
        <p className="text-brand-silver/50 text-lg">
          Our AI analyzes application signals against institutional policy appetite in real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {lenders.map((lender, i) => (
          <motion.div
            key={lender.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="group relative"
          >
            <div className={cn(
              "absolute inset-0 bg-gradient-to-br transition-opacity opacity-0 group-hover:opacity-20 rounded-[2.5rem] blur-xl",
              lender.suitabilityScore > 90 ? "from-brand-cyan" : "from-brand-amber"
            )} />
            <div className="relative glass p-8 rounded-[2.5rem] space-y-8 border-white/5 group-hover:border-white/20 transition-all flex flex-col h-full bg-brand-midnight/40">
              <div className="flex justify-between items-start">
                <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center text-3xl shadow-inner">
                  {lender.logo}
                </div>
                <div className="text-right">
                   <div className="text-[10px] uppercase font-bold text-brand-silver/40 tracking-widest mb-1">Suitability</div>
                   <div className={cn("text-3xl font-black", lender.suitabilityScore > 90 ? "text-brand-cyan" : "text-brand-amber")}>
                     {lender.suitabilityScore}%
                   </div>
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-white group-hover:text-brand-cyan transition-colors">{lender.name}</h3>
                <div className="flex items-center gap-2 text-xs text-brand-silver/40">
                  <span className="px-2 py-0.5 glass rounded uppercase text-[8px] font-bold border-white/10">{lender.riskAppetite} Risk Appetite</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="glass p-4 rounded-2xl space-y-2">
                  <div className="text-[10px] font-bold text-brand-silver/30 uppercase">Max LVR</div>
                  <div className="text-lg font-bold text-white">{lender.maxLVR}%</div>
                </div>
                <div className="glass p-4 rounded-2xl space-y-2">
                  <div className="text-[10px] font-bold text-brand-silver/30 uppercase">Policy Fit</div>
                  <div className="text-lg font-bold text-white">{lender.policyFit}%</div>
                </div>
              </div>

              <div className="space-y-4 flex-1">
                 <div className="text-xs font-bold text-brand-silver/40 uppercase mb-2">Recommendation Reason</div>
                 <p className="text-sm text-brand-silver/60 leading-relaxed italic border-l-2 border-brand-cyan/30 pl-4">
                   "{lender.recommendationReason}"
                 </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex gap-2 overflow-x-auto pb-2">
                 {lender.postcodeAppetite.map(pa => (
                    <span key={pa} className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-black uppercase text-brand-silver/40 border border-white/5 whitespace-nowrap">
                       {pa} POSTCODES
                    </span>
                 ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
