import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Rocket, Target, Shield, Info, ArrowRight, Activity, Clock } from 'lucide-react';
import { MetricCard } from '../components/CommonUI';
import { cn } from '../lib/utils';

export function HomePage() {
  return (
    <div className="relative">
      {/* Background Decor */}
      <div className="fixed inset-0 data-grid-bg opacity-40 pointer-events-none" />
      <div className="fixed top-0 right-0 w-1/2 h-1/2 bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-1/3 h-1/3 bg-brand-amber/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 pt-32 pb-20 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-xs font-bold text-brand-cyan uppercase tracking-widest border-brand-cyan/30">
            <Target size={14} /> AI-Powered Lending Evolution
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white leading-[1.1]">
            Mortgage Automation, <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-cyan via-white to-brand-amber">
              Structured
            </span> From Capture.
          </h1>

          <p className="text-lg md:text-xl text-brand-silver/50 max-w-2xl mx-auto leading-relaxed">
            Eliminate manual interpretation. APICKLE combines high-fidelity data capture with policy-grounded AI decisioning for a flawless lending workflow.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/demo" className="bg-brand-cyan text-brand-midnight px-10 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:shadow-[0_0_40px_rgba(0,242,255,0.4)] hover:scale-105 transition-all">
              View Live Demo <ArrowRight size={20} />
            </Link>
            <Link to="/architecture" className="glass hover:bg-white/10 text-white px-10 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all">
              See Architecture
            </Link>
          </div>
        </motion.div>

        {/* Hero Visual */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-20 w-full max-w-5xl relative aspect-video glass rounded-3xl p-1 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-midnight/80" />
          <div className="w-full h-full bg-brand-midnight/40 flex items-center justify-center overflow-hidden">
             <div className="flex items-center gap-12 md:gap-20">
                {[
                  { icon: Target, label: "Capture" },
                  { icon: Shield, label: "Policy" },
                  { icon: Info, label: "Decision" },
                  { icon: Rocket, label: "Execute" }
                ].map((item, i) => (
                  <div key={i} className="relative flex flex-col items-center">
                    <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center relative z-10 hover:border-brand-cyan/50 transition-colors">
                      <item.icon className="text-brand-cyan" size={32} />
                    </div>
                    <span className="mt-4 text-xs font-bold text-brand-silver/50 uppercase tracking-widest">{item.label}</span>
                  </div>
                ))}
             </div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <MetricCard title="Applications Processed" value="24,850" subValue="+12% MoM" trend="up" icon={Target} />
        <MetricCard title="Avg. Review Time" value="4.2m" subValue="-65% reduction" trend="up" icon={Clock} />
        <MetricCard title="Policy Checks" value="1.2M+" subValue="v2.4 active" icon={Shield} />
        <MetricCard title="Success Rate" value="98.4%" subValue="Decision accuracy" trend="up" icon={Activity} />
      </section>

      {/* Features Grid */}
      <section className="py-32 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
             <h2 className="text-4xl md:text-5xl font-black text-white">Advanced AI Pipeline</h2>
             <p className="text-brand-silver/50 max-w-2xl mx-auto">Three specialized layers working in harmony to deliver perfect lending outcomes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               {
                 title: "Mystro Data Capture",
                 desc: "Zero-interpretation capture layer. Normalizes entity structures, property data, and liabilities into high-fidelity JSON payload.",
                 color: "brand-cyan",
                 icon: Target
               },
               {
                 title: "AI Decision Engine",
                 desc: "Policy grounding plus APICKLE reasoning. Real-time assessment against LVR, policy, and risk thresholds with deep reasoning.",
                 color: "brand-amber",
                 icon: Shield
               },
               {
                 title: "Execution Framework",
                 desc: "Instant downstream syndication. Pushes to broker tools, lender portals, and generates audit-ready PDF summaries.",
                 color: "white",
                 icon: Rocket
               }
             ].map((f, i) => (
                <div key={i} className="glass p-10 rounded-3xl space-y-6 hover:translate-y-[-10px] transition-all border-white/5 hover:border-white/10 group">
                  <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center transition-colors", i === 0 ? "bg-brand-cyan/10" : i === 1 ? "bg-brand-amber/10" : "bg-white/10")}>
                    <f.icon className={cn(i === 0 ? "text-brand-cyan" : i === 1 ? "text-brand-amber" : "text-white")} size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{f.title}</h3>
                  <p className="text-brand-silver/50 leading-relaxed">{f.desc}</p>
                </div>
             ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-4">
         <div className="max-w-5xl mx-auto glass rounded-[3rem] p-12 md:p-20 text-center space-y-8 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-cyan to-transparent" />
            <h2 className="text-4xl md:text-6xl font-black text-white">Ready to automate?</h2>
            <p className="text-xl text-brand-silver/50 max-w-xl mx-auto">
              Experience the future of lending automation today with our interactive MVP sandbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/login" className="bg-white text-brand-midnight px-12 py-5 rounded-2xl font-black text-lg transition-transform hover:scale-105">Get Access</Link>
              <Link to="/demo" className="glass text-white px-12 py-5 rounded-2xl font-black text-lg hover:bg-white/10 transition-colors">Launch Demo</Link>
            </div>
         </div>
      </section>
    </div>
  );
}
