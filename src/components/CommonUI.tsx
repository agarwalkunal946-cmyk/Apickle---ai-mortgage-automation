import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Clock } from 'lucide-react';
import { cn } from '../lib/utils';
import { ApplicationStatus, TrafficLight } from '../types';

export function TrafficLightBadge({ light }: { light: TrafficLight }) {
  const styles = {
    Green: "bg-green-500/10 text-green-400 border-green-500/20",
    Amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    Red: "bg-red-500/10 text-red-400 border-red-500/20",
  };
  
  return (
    <div className={cn("inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border", styles[light])}>
      <div className={cn("w-2 h-2 rounded-full animate-pulse", light === 'Green' ? 'bg-green-500' : light === 'Amber' ? 'bg-amber-500' : 'bg-red-500')} />
      {light}
    </div>
  );
}

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  const config = {
    Proceed: { color: "text-green-400 bg-green-500/10 border-green-500/20", icon: CheckCircle2 },
    Escalate: { color: "text-amber-400 bg-amber-500/10 border-amber-500/20", icon: AlertTriangle },
    Decline: { color: "text-red-400 bg-red-500/10 border-red-500/20", icon: XCircle },
    Pending: { color: "text-brand-silver/50 bg-white/5 border-white/10", icon: Clock },
  };

  const { color, icon: Icon } = config[status];

  return (
    <div className={cn("inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold border", color)}>
      <Icon size={14} />
      {status}
    </div>
  );
}

export function DisclaimerBanner() {
  return (
    <div className="bg-brand-amber text-brand-midnight py-2 px-4 text-center text-xs font-bold tracking-tight uppercase sticky top-0 z-[60]">
      Demo only. APICKLE does not provide financial advice or final credit decisions in this prototype. Human review is required.
    </div>
  );
}

export function MetricCard({ title, value, subValue, trend, icon: Icon }: { title: string, value: string | number, subValue?: string, trend?: 'up' | 'down', icon: any }) {
  return (
    <div className="glass p-6 rounded-2xl space-y-4 hover:border-white/20 transition-all group">
      <div className="flex justify-between items-start">
        <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-brand-cyan/20 transition-colors">
          <Icon className="text-brand-cyan" size={24} />
        </div>
        {trend && (
          <div className={cn("text-xs font-bold px-2 py-1 rounded-full", trend === 'up' ? 'text-green-400 bg-green-500/10' : 'text-red-400 bg-red-500/10')}>
            {trend === 'up' ? '+' : '-'}{Math.floor(Math.random() * 12)}%
          </div>
        )}
      </div>
      <div>
        <h4 className="text-brand-silver/50 text-sm font-medium">{title}</h4>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-white">{value}</span>
          {subValue && <span className="text-xs text-brand-silver/30">{subValue}</span>}
        </div>
      </div>
    </div>
  );
}
