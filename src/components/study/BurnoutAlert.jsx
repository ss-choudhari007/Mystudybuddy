import React from 'react';
import { useBurnoutDetection } from '../../hooks/useBurnoutDetection';
import { AlertTriangle, Flame } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function BurnoutAlert() {
  const { isBurnoutRisk, messages, riskLevel } = useBurnoutDetection();

  if (!isBurnoutRisk) return null;

  return (
    <div className={cn(
      "mb-8 rounded-xl p-5 border shadow-lg flex gap-4 items-start transition-all animate-in fade-in slide-in-from-top-4",
      riskLevel === 'high' 
        ? "bg-danger/10 border-danger/50 text-danger" 
        : "bg-warning/10 border-warning/50 text-warning"
    )}>
      <div className={cn(
        "p-2 rounded-lg",
        riskLevel === 'high' ? "bg-danger/20" : "bg-warning/20"
      )}>
        {riskLevel === 'high' ? <Flame size={24} /> : <AlertTriangle size={24} />}
      </div>
      
      <div>
        <h4 className="font-semibold text-lg mb-1">
          {riskLevel === 'high' ? 'High Burnout Risk Detected' : 'Burnout Warning'}
        </h4>
        <ul className="list-disc list-inside space-y-1 text-sm opacity-90">
          {messages.map((msg, i) => (
            <li key={i}>{msg}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
