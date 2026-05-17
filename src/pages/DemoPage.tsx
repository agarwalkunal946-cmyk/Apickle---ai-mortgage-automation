import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Rocket, Target, Shield, Info, CheckCircle2, ChevronRight, Loader2, Code, FileText, Share2, ClipboardCheck } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Application, ApplicantType, PropertyPurpose } from '../types';
import { cn, formatCurrency } from '../lib/utils';
import { TrafficLightBadge } from '../components/CommonUI';

export function DemoPage() {
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const { addApplication } = useLocalStorage();
  const [formData, setFormData] = useState({
    applicantName: 'Sarah Jenkins',
    entityName: '',
    applicantType: 'Individual' as ApplicantType,
    income: 120000,
    loanAmount: 450000,
    propertyValue: 600000,
    liabilities: 15000,
    postcode: '2000',
    propertyPurpose: 'Owner Occupied' as PropertyPurpose,
    consent: true
  });

  const [decision, setDecision] = useState<Application | null>(null);

  const lvr = (formData.loanAmount / formData.propertyValue) * 100;

  const handleNext = async () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
      setIsProcessing(true);
      // Simulate AI Processing delay
      setTimeout(() => {
        const finalStatus = lvr <= 70 && formData.consent ? 'Proceed' : lvr <= 85 ? 'Escalate' : 'Decline';
        const finalTraffic = finalStatus === 'Proceed' ? 'Green' : finalStatus === 'Escalate' ? 'Amber' : 'Red';
        
        const res: Application = {
          id: 'APP-' + Math.floor(Math.random() * 1000).toString().padStart(3, '0'),
          ...formData,
          status: finalStatus,
          trafficLight: finalTraffic,
          lvr: Number(lvr.toFixed(2)),
          dateSubmitted: new Date().toISOString(),
          servicingProxy: 1.2 + (Math.random() * 0.8),
          netLendPosition: formData.income * 0.45 * 12 - (formData.loanAmount * 0.05) - formData.liabilities,
          reasonCodes: lvr > 85 ? ['LVR_CRITICAL'] : lvr > 70 ? ['LVR_HIGH'] : ['LVR_OPTIMAL'],
          riskSignals: formData.liabilities > 50000 ? ['High risk exposure'] : [],
          summaryNarrative: `AI Assessment complete for ${formData.applicantName}. The ${finalStatus} decision is based on a calculated LVR of ${lvr.toFixed(2)}% and verified income levels.`
        };
        setDecision(res);
        addApplication(res);
        setIsProcessing(false);
        setStep(4);
      }, 3000);
    } else if (step === 4) {
      setStep(5);
    }
  };

  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
      {/* Stepper */}
      <div className="flex justify-between items-center mb-16 max-w-4xl mx-auto overflow-x-auto gap-4 pb-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex items-center gap-2">
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all",
              step >= i ? "bg-brand-cyan text-brand-midnight shadow-[0_0_15px_rgba(0,242,255,0.4)]" : "glass text-brand-silver/30"
            )}>
              {step > i ? <CheckCircle2 size={20} /> : i}
            </div>
            <span className={cn("hidden md:block text-xs font-bold uppercase tracking-widest", step >= i ? "text-brand-cyan" : "text-brand-silver/30")}>
              {['Data Capture', 'JSON Capture', 'AI Reasoning', 'Decision', 'Execution'][i-1]}
            </span>
            {i < 5 && <div className="w-8 h-[1px] bg-white/10" />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Step Content */}
        <div className="space-y-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-8">
                <div className="space-y-2">
                  <h2 className="text-4xl font-black text-white">Mystro Data Capture</h2>
                  <p className="text-brand-silver/50">Capture structured data flawlessly. No manual interpretation required.</p>
                </div>
                <div className="glass p-8 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-xs font-bold text-brand-silver/40 uppercase">Applicant Name</label>
                      <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-cyan outline-none transition-all" value={formData.applicantName} onChange={e => setFormData({...formData, applicantName: e.target.value})} />
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-bold text-brand-silver/40 uppercase">Applicant Type</label>
                      <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-cyan outline-none" value={formData.applicantType} onChange={e => setFormData({...formData, applicantType: e.target.value as ApplicantType})}>
                        <option value="Individual">Individual</option>
                        <option value="Joint">Joint</option>
                        <option value="Company">Company</option>
                      </select>
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-bold text-brand-silver/40 uppercase">Annual Income</label>
                      <input type="number" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-cyan outline-none" value={formData.income} onChange={e => setFormData({...formData, income: Number(e.target.value)})} />
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-bold text-brand-silver/40 uppercase">Loan Amount</label>
                      <input type="number" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-cyan outline-none" value={formData.loanAmount} onChange={e => setFormData({...formData, loanAmount: Number(e.target.value)})} />
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-bold text-brand-silver/40 uppercase">Property Value</label>
                      <input type="number" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-cyan outline-none" value={formData.propertyValue} onChange={e => setFormData({...formData, propertyValue: Number(e.target.value)})} />
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs font-bold text-brand-silver/40 uppercase">Postcode</label>
                      <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-brand-cyan outline-none" value={formData.postcode} onChange={e => setFormData({...formData, postcode: e.target.value})} />
                   </div>
                   <div className="md:col-span-2 flex items-center gap-3 glass p-4 rounded-xl">
                      <input type="checkbox" checked={formData.consent} onChange={e => setFormData({...formData, consent: e.target.checked})} className="w-5 h-5 accent-brand-cyan" />
                      <span className="text-sm text-brand-silver/70">I consent to automated policy assessment and data grounding.</span>
                   </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-8">
                 <div className="space-y-2">
                    <h2 className="text-4xl font-black text-white">Clean JSON Output</h2>
                    <p className="text-brand-silver/50">Mystro normalizes input into structured signals for the AI Reasoning layer.</p>
                 </div>
                 <div className="glass p-6 rounded-3xl font-mono text-sm leading-relaxed overflow-hidden">
                    <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-4">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/30" />
                        <div className="w-3 h-3 rounded-full bg-amber-500/30" />
                        <div className="w-3 h-3 rounded-full bg-green-500/30" />
                      </div>
                      <span className="text-[10px] text-brand-cyan uppercase font-bold tracking-widest">application_payload.json</span>
                    </div>
                    <pre className="text-brand-cyan/80 overflow-x-auto">
                      {JSON.stringify({
                        application_id: "CAPT-" + Math.random().toString(36).substr(2, 6).toUpperCase(),
                        timestamp: new Date().toISOString(),
                        source: "mystro_web_capture",
                        metadata: {
                           version: "4.2.0",
                           security: "aes-256-gcm"
                        },
                        data: formData
                      }, null, 2)}
                    </pre>
                 </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" className="space-y-12">
                 <div className="space-y-2">
                    <h2 className="text-4xl font-black text-white">AI Decision Engine</h2>
                    <p className="text-brand-silver/50">Grounding real-time application data against APICKLE policy graphs.</p>
                 </div>
                 <div className="space-y-6">
                    {[
                      { label: 'Grounding Postcode Appetite', status: 'done' },
                      { label: 'Calculating Servicing Proxy', status: 'done' },
                      { label: 'Reasoning LVR Thresholds', status: 'loading' },
                      { label: 'Cross-referencing APICKLE Credit Rules', status: 'pending' },
                      { label: 'Synthesizing Narrative Summary', status: 'pending' }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-4 glass p-5 rounded-2xl border-white/5">
                        <div className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center",
                          item.status === 'done' ? "bg-green-500/20 text-green-400" : item.status === 'loading' ? "bg-brand-cyan/20 text-brand-cyan animate-spin" : "bg-white/5 text-brand-silver/20"
                        )}>
                          {item.status === 'done' ? <CheckCircle2 size={24} /> : item.status === 'loading' ? <Loader2 size={24} /> : <div className="w-6 h-6 border-2 border-white/10 rounded-full" />}
                        </div>
                        <span className={cn("font-bold text-lg", item.status === 'pending' ? "text-brand-silver/20" : "text-white")}>{item.label}</span>
                      </div>
                    ))}
                 </div>
              </motion.div>
            )}

            {step === 4 && decision && (
               <motion.div key="step4" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8">
                  <div className="space-y-2">
                    <h2 className="text-4xl font-black text-white">AI Assessment Results</h2>
                    <p className="text-brand-silver/50">Policy-grounded reasoning complete. Recommendation ready for execution.</p>
                  </div>
                  <div className={cn("p-1 rounded-[2rem] transition-all bg-gradient-to-br shadow-2xl", decision.trafficLight === 'Green' ? "from-green-500/40 to-transparent" : decision.trafficLight === 'Amber' ? "from-amber-500/40 to-transparent" : "from-red-500/40 to-transparent")}>
                    <div className="bg-brand-midnight p-8 rounded-[1.8rem] space-y-8">
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <span className="text-xs font-bold text-brand-silver/40 uppercase tracking-widest">Initial Decision</span>
                          <h3 className={cn("text-5xl font-black", decision.trafficLight === 'Green' ? "text-green-500 font-black" : decision.trafficLight === 'Amber' ? "text-amber-500" : "text-red-500")}>
                            {decision.status}
                          </h3>
                        </div>
                        <TrafficLightBadge light={decision.trafficLight} />
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div className="glass p-4 rounded-2xl">
                          <span className="text-[10px] uppercase font-bold text-brand-silver/40">LVR</span>
                          <div className="text-xl font-bold">{decision.lvr}%</div>
                        </div>
                        <div className="glass p-4 rounded-2xl">
                          <span className="text-[10px] uppercase font-bold text-brand-silver/40">Servicing</span>
                          <div className="text-xl font-bold">{decision.servicingProxy?.toFixed(2)}x</div>
                        </div>
                        <div className="glass p-4 rounded-2xl">
                          <span className="text-[10px] uppercase font-bold text-brand-silver/40">Signal</span>
                          <div className="text-xl font-bold">{decision.riskSignals.length > 0 ? "⚠️ alert" : "✅ clean"}</div>
                        </div>
                      </div>

                      <div className="space-y-3">
                         <h4 className="text-xs font-bold text-brand-silver/40 uppercase">AI Reasoning Narrative</h4>
                         <p className="text-brand-silver/70 leading-relaxed italic bg-white/5 p-4 rounded-xl border-l-2 border-brand-cyan">
                            "{decision.summaryNarrative}"
                         </p>
                      </div>
                    </div>
                  </div>
               </motion.div>
            )}

            {step === 5 && (
              <motion.div key="step5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                 <div className="space-y-2">
                    <h2 className="text-4xl font-black text-white">Execution Layer</h2>
                    <p className="text-brand-silver/50">Application output successfully distributed to downstream stakeholders.</p>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { icon: LayoutDashboard, title: "Broker Portal", status: "Injected", time: "0.2ms" },
                      { icon: Share2, title: "Lender Workflow", status: "Triggered", time: "1.4ms" },
                      { icon: FileText, title: "PDF Summary", status: "Generated", time: "0.8ms" },
                      { icon: ClipboardCheck, title: "Audit Trail", status: "Persisted", time: "0.1ms" },
                    ].map((exec, i) => (
                      <div key={i} className="glass p-6 rounded-2xl flex items-center justify-between group hover:border-brand-cyan/30 transition-all">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-brand-cyan/20">
                            <exec.icon className="text-brand-cyan" size={24} />
                          </div>
                          <div>
                            <h4 className="font-bold text-white">{exec.title}</h4>
                            <span className="text-xs text-green-400 font-mono">{exec.status}</span>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono text-brand-silver/30">{exec.time}</span>
                      </div>
                    ))}
                 </div>
                 <div className="pt-8">
                    <button onClick={() => setStep(1)} className="w-full py-5 glass hover:bg-white/10 rounded-2xl font-black text-lg transition-all">
                      Restart Interactive Demo
                    </button>
                 </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Nav Buttons */}
          <div className="pt-8 flex gap-4">
            {step < 5 && step !== 3 && (
              <button 
                onClick={handleNext}
                className="flex-1 bg-brand-cyan text-brand-midnight py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:shadow-[0_0_30px_rgba(0,242,255,0.4)] transition-all"
              >
                {step === 1 ? "Collect Data" : step === 2 ? "Run AI Reasoning" : "Proceed to Execution"} 
                <ChevronRight size={24} />
              </button>
            )}
            {step > 1 && step < 5 && (
              <button onClick={() => setStep(step - 1)} className="px-8 glass hover:bg-white/10 rounded-2xl font-black text-lg">Back</button>
            )}
          </div>
        </div>

        {/* Info Column */}
        <div className="space-y-6 lg:sticky lg:top-32">
           <div className="glass p-8 rounded-3xl border-brand-cyan/20">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-brand-cyan">
                <Info size={20} /> Workflow Intel
              </h3>
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-brand-silver/40">
                    <span>LVR Impact</span>
                    <span className={cn(lvr > 85 ? "text-red-400" : "text-brand-cyan")}>{lvr.toFixed(1)}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div animate={{ width: `${Math.min(lvr, 100)}%` }} className={cn("h-full", lvr > 85 ? "bg-red-500" : lvr > 70 ? "bg-amber-500" : "bg-green-500")} />
                  </div>
                </div>
                
                <div className="space-y-4">
                   <p className="text-sm text-brand-silver/60">
                     The demo uses real-time logic to assess the input. 
                     LVR triggers different decision paths.
                   </p>
                   <ul className="space-y-2">
                      <li className="flex items-center gap-2 text-xs text-brand-silver/40">
                         <div className="w-2 h-2 rounded-full bg-green-500" /> &lt; 70% LVR = Auto Proceed
                      </li>
                      <li className="flex items-center gap-2 text-xs text-brand-silver/40">
                         <div className="w-2 h-2 rounded-full bg-amber-500" /> 70-85% LVR = Escalate
                      </li>
                      <li className="flex items-center gap-2 text-xs text-brand-silver/40">
                         <div className="w-2 h-2 rounded-full bg-red-500" /> &gt; 85% LVR = Auto Decline
                      </li>
                   </ul>
                </div>
              </div>
           </div>

           <div className="glass p-8 rounded-3xl space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-widest">Compliance Badge</h4>
              <div className="flex items-center gap-3 text-brand-silver/50">
                <Shield className="text-brand-amber" size={24} />
                <p className="text-xs leading-relaxed italic">
                  "Every AI decision is fully traceable back to the grounding policy version. Human review is always the final layer."
                </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

const LayoutDashboard = (props: any) => <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>;
