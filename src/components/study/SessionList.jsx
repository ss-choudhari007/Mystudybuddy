import React from 'react';
import { useStudy } from '../../context/StudyContext';
import { Clock, BookOpen, Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';

export default function SessionList() {
  const { sessions } = useStudy();

  const today = new Date().toISOString().split('T')[0];
  const todaySessions = sessions
    .filter(s => s.timestamp.startsWith(today))
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  if (todaySessions.length === 0) {
    return (
      <div className="bg-surface rounded-2xl p-8 border border-slate-700/50 flex flex-col items-center justify-center text-center h-full">
        <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
          <BookOpen className="text-slate-500 w-8 h-8" />
        </div>
        <h4 className="text-lg font-medium text-text mb-1">No sessions yet</h4>
        <p className="text-text-muted text-sm max-w-xs">Start the timer to log your first study session of the day.</p>
      </div>
    );
  }

  const formatDuration = (seconds) => {
    if (seconds < 60) return `${seconds} sec`;
    const m = Math.floor(seconds / 60);
    return `${m} min`;
  };

  return (
    <div className="bg-surface rounded-2xl border border-slate-700/50 overflow-hidden flex flex-col h-full max-h-[500px]">
      <div className="p-6 border-b border-slate-700/50 bg-slate-800/20 flex justify-between items-center">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <CalendarIcon size={20} className="text-primary" />
          Today's Activity
        </h3>
        <span className="text-sm font-medium bg-primary/20 text-primary px-3 py-1 rounded-full">
          {todaySessions.length} Sessions
        </span>
      </div>
      
      <div className="p-4 overflow-y-auto flex-1 space-y-3 custom-scrollbar">
        {todaySessions.map(session => (
          <div key={session.id} className="bg-background rounded-xl p-4 border border-slate-700/50 flex items-center justify-between group hover:border-primary/50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                <BookOpen size={18} />
              </div>
              <div>
                <h4 className="font-medium text-text">{session.subject}</h4>
                <p className="text-xs text-text-muted mt-0.5">
                  {format(new Date(session.timestamp), 'h:mm a')}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-1.5 text-sm font-medium text-slate-300 bg-slate-800 px-3 py-1.5 rounded-lg">
              <Clock size={14} className="text-primary" />
              {formatDuration(session.duration)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
