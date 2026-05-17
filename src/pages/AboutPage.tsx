import React from 'react';
import { motion } from 'motion/react';
import { Target, Shield, Rocket, ChevronsRight, ArrowRight, Zap, Info, Clock, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto space-y-32">
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
             <div className="inline-flex items-center gap-2 px-3 py-1 glass rounded-full text-[10px] font-bold text-brand-cyan uppercase tracking-widest">
                Our Mission
             </div>
             <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none">
               Automating Lending to <span className="text-brand-cyan">Zero</span> Friction.
             </h1>
             <p className="text-lg text-brand-silver/50 leading-relaxed">
               APICKLE was born out of a simple observation: mortgage applications are a mess of unstructured data. We built the missing orchestration layer to turn that chaos into flawless automated decisions.
             </p>
             <div className="flex gap-6 pt-4">
                <div className="space-y-1">
                   <div className="text-3xl font-black text-white tracking-tighter">95%</div>
                   <div className="text-[10px] font-bold uppercase text-brand-silver/40 tracking-widest">Automation Yield</div>
                </div>
                <div className="w-[1px] h-12 bg-white/5" />
                <div className="space-y-1">
                   <div className="text-3xl font-black text-white tracking-tighter">&lt; 2s</div>
                   <div className="text-[10px] font-bold uppercase text-brand-silver/40 tracking-widest">Decision Latency</div>
                </div>
                <div className="w-[1px] h-12 bg-white/5" />
                <div className="space-y-1">
                   <div className="text-3xl font-black text-white tracking-tighter">100%</div>
                   <div className="text-[10px] font-bold uppercase text-brand-silver/40 tracking-widest">Traceable Audit</div>
                </div>
             </div>
          </motion.div>

          <div className="relative">
             <div className="absolute inset-0 bg-brand-cyan/20 blur-[100px] rounded-full" />
             <div className="glass p-2 rounded-[3.5rem] relative z-10 animate-pulse-slow">
                <div className="bg-brand-midnight/60 backdrop-blur-2xl rounded-[3rem] p-12 aspect-square flex items-center justify-center overflow-hidden relative">
                   <Rocket className="text-brand-cyan absolute opacity-10" size={300} />
                   <div className="text-center space-y-6 relative z-20">
                      <div className="w-20 h-20 bg-brand-cyan rounded-3xl mx-auto flex items-center justify-center shadow-[0_0_50px_rgba(0,242,255,0.4)]">
                         <Zap className="text-brand-midnight" size={40} />
                      </div>
                      <h3 className="text-2xl font-black text-white uppercase italic tracking-widest">Powered By APICKLE AI</h3>
                   </div>
                </div>
             </div>
          </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Transparency", icon: Info, desc: "We believe in explainable AI. Every decision comes with a reasoning narrative and policy anchors." },
            { title: "Speed", icon: Clock, desc: "Legacy systems take days. We take seconds. Speed is our primary design constraint." },
            { title: "Compliance", icon: Shield, desc: "Built with regulatory-first architecture. We bridge the gap between AI and auditability." }
          ].map((vision, i) => (
            <div key={i} className="glass p-10 rounded-[2.5rem] space-y-6 hover:bg-white/10 transition-all border-white/5 group">
               <div className="w-14 h-14 bg-brand-cyan/10 rounded-2xl flex items-center justify-center group-hover:bg-brand-cyan/20 transition-colors">
                  <vision.icon className="text-brand-cyan" size={28} />
               </div>
               <h3 className="text-2xl font-bold text-white tracking-tight">{vision.title}</h3>
               <p className="text-brand-silver/50 leading-relaxed font-medium">{vision.desc}</p>
            </div>
          ))}
       </div>

       <section className="py-20 glass rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-cyan/10 to-transparent pointer-events-none" />
          <div className="max-w-3xl space-y-8 relative z-10">
             <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">The team behind <br /> the machine.</h2>
             <p className="text-lg text-brand-silver/50">
               We're a collective of fintech engineers, credit risk experts, and AI researchers obsessed with building the world's most robust lending pipeline.
             </p>
             <button className="inline-flex items-center gap-3 bg-brand-cyan text-brand-midnight px-10 py-5 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-[0_0_20px_rgba(0,242,255,0.4)]">
                Join our Journey <ArrowRight size={20} />
             </button>
          </div>
       </section>
    </div>
  );
}
