import React from 'react';
import { motion } from 'motion/react';
import { Target, Shield, Rocket, ChevronsDown, Database, Cpu, Globe, Lock, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

export function ArchitecturePage() {
  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto space-y-32">
      {/* Header */}
      <div className="text-center space-y-6 max-w-3xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-5xl md:text-7xl font-black text-white tracking-tighter"
        >
          The 3-Layer <br /> 
          <span className="text-brand-cyan italic">Command</span> Chain
        </motion.h1>
        <p className="text-brand-silver/50 text-xl leading-relaxed">
          APICKLE isn't just an AI wrapper. It's a vertically integrated automation stack built for the future of credit decisioning.
        </p>
      </div>

      {/* Diagram Section */}
      <div className="relative space-y-20">
        {/* Connector Line Background */}
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-brand-cyan via-white/10 to-brand-amber opacity-20 hidden lg:block" />

        {[
          {
            layer: "01",
            title: "Mystro Data Capture",
            icon: Target,
            desc: "The 'Clean Input' foundation. Mystro normalizes disparate data sources - bank statements, tax returns, property hubs - into a high-fidelity JSON structure. It removes the noise so the AI can focus on the signals.",
            points: ["Structured Entity Mapping", "Property Data Normalization", "Liability Verification", "Consent Aggregation"],
            color: "brand-cyan"
          },
          {
            layer: "02",
            title: "Decision Reasoning",
            icon: Shield,
            desc: "The 'Intelligence' core. Powered by APICKLE policy reasoning. We ground each application against multi-dimensional policy vectors and credit rules in real-time.",
            points: ["Policy Knowledge Grounding", "LVR Threshold Calculation", "Servicing Proxy Verification", "Risk Signal Detection"],
            color: "brand-amber"
          },
          {
            layer: "03",
            title: "Execution Matrix",
            icon: Rocket,
            desc: "The 'Output' layer. Secure delivery of the reasoning result to every corner of your institutional ecosystem. From API injection to broker-ready dashboards and immutable audit trails.",
            points: ["API Downstream Syndication", "Broker/Lender Dashboards", "PDF Summaries", "Human-in-the-loop triggers"],
            color: "white"
          }
        ].map((layer, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={cn(
              "flex flex-col lg:flex-row items-center gap-12 lg:gap-24 relative",
              idx % 2 === 1 ? "lg:flex-row-reverse" : ""
            )}
          >
             <div className="flex-1 space-y-8 glass p-10 md:p-12 rounded-[3rem] border-white/5 hover:border-white/20 transition-all shadow-2xl relative">
                <div className="absolute -top-6 left-12 px-6 py-2 bg-brand-midnight border border-white/10 rounded-full text-xs font-black tracking-[0.5em] text-brand-silver/50">
                  LAYER {layer.layer}
                </div>
                <div className="flex items-center gap-4">
                  <div className={cn("w-16 h-16 rounded-[1.5rem] flex items-center justify-center", idx === 0 ? "bg-brand-cyan/10" : idx === 1 ? "bg-brand-amber/10" : "bg-white/10")}>
                    <layer.icon className={cn(idx === 0 ? "text-brand-cyan" : idx === 1 ? "text-brand-amber" : "text-white")} size={32} />
                  </div>
                  <h3 className="text-3xl font-black text-white">{layer.title}</h3>
                </div>
                <p className="text-lg text-brand-silver/50 leading-relaxed">{layer.desc}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {layer.points.map((p, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-brand-silver/70">
                       <CheckCircle2 size={16} className="text-brand-cyan" /> {p}
                    </div>
                  ))}
                </div>
             </div>

             <div className="lg:w-48 flex justify-center relative">
                <div className="w-12 h-12 glass rounded-full flex items-center justify-center animate-bounce z-20">
                  <ChevronsDown className="text-brand-cyan" size={24} />
                </div>
                {/* Visual side-element */}
                <div className={cn(
                  "hidden lg:block absolute top-1/2 -translate-y-1/2 w-32 h-32 blur-[80px] opacity-20 transition-all",
                  idx === 0 ? "bg-brand-cyan" : idx === 1 ? "bg-brand-amber" : "bg-white"
                )} />
             </div>

             <div className="flex-1 hidden lg:block">
                {/* Visual Accent */}
                <div className="glass aspect-square rounded-[3rem] p-1 overflow-hidden group">
                  <div className="w-full h-full bg-brand-midnight/40 rounded-[2.8rem] flex items-center justify-center p-8 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50" />
                     <Cpu className={cn("transition-transform group-hover:scale-125 duration-700", idx === 0 ? "text-brand-cyan/20" : idx === 1 ? "text-brand-amber/20" : "text-white/20")} size={200} />
                     <h4 className="absolute text-5xl font-black text-white/5 select-none">{layer.title}</h4>
                  </div>
                </div>
             </div>
          </motion.div>
        ))}
      </div>

      {/* Compliance Grid */}
      <section className="space-y-16">
        <div className="text-center">
            <h2 className="text-4xl font-black text-white mb-4">Enterprise Compliance Matrix</h2>
            <p className="text-brand-silver/50">APICKLE adheres to strict regulatory frameworks across every layer.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Globe, title: "Data Sovereignty", desc: "Region-locked processing ensures your applicant data never leaves your jurisdiction." },
            { icon: Lock, title: "Zero-Trust Mesh", desc: "End-to-end encryption with rotating policy versioning for maximum security." },
            { icon: Database, title: "Immutable Audit", desc: "Every decision is hashed and logged in a tamper-proof event storage layer." },
            { icon: Shield, title: "Policy Isolation", desc: "Lending rules are sandboxed from the reasoning model to prevent bias escalation." },
            { icon: Target, title: "Consent Guard", desc: "Granular consent tracking baked into the DNA of the capture layer." },
            { icon: Rocket, title: "Human Override", desc: "Built-in escalation paths ensuring human oversight is always one click away." }
          ].map((c, i) => (
            <div key={i} className="glass p-8 rounded-[2rem] space-y-4 hover:bg-white/10 transition-all">
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center">
                <c.icon className="text-brand-cyan" size={24} />
              </div>
              <h4 className="text-lg font-bold text-white">{c.title}</h4>
              <p className="text-sm text-brand-silver/50 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const CheckCircle2 = (props: any) => <svg {...props} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="m9 12 2 2 4-4"></path></svg>;
