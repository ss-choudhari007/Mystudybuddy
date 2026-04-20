import React, { useMemo } from 'react';
import { useStudy } from '../../context/StudyContext';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line
} from 'recharts';
import { format, subDays, parseISO } from 'date-fns';

export default function ProductivityStats() {
  const { sessions } = useStudy();

  // Advanced React: useMemo for heavy data transformation
  const chartData = useMemo(() => {
    if (!sessions.length) return [];

    // Generate last 7 days including today
    const last7Days = Array.from({ length: 7 }).map((_, i) => {
      const d = subDays(new Date(), 6 - i);
      return {
        dateStr: d.toISOString().split('T')[0],
        displayDate: format(d, 'MMM dd'),
        studyMinutes: 0,
        efficiency: 85 // Mock baseline efficiency
      };
    });

    sessions.forEach(session => {
      const sessionDate = session.timestamp.split('T')[0];
      const dayData = last7Days.find(d => d.dateStr === sessionDate);
      if (dayData) {
        dayData.studyMinutes += (session.duration / 60);
      }
    });

    // Round minutes to 1 decimal place for cleaner tooltips
    last7Days.forEach(day => {
      day.studyMinutes = Number(day.studyMinutes.toFixed(1));
    });

    // Calculate dynamic efficiency (drops if they study > 120 mins a day without proper breaks in our theoretical model)
    last7Days.forEach(day => {
      if (day.studyMinutes > 120) {
        day.efficiency = Math.max(50, 100 - ((day.studyMinutes - 120) * 0.2));
      } else if (day.studyMinutes > 0) {
        day.efficiency = 95;
      } else {
        day.efficiency = 0;
      }
    });

    return last7Days;
  }, [sessions]);

  if (!sessions.length) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <p className="text-text-muted text-lg">Not enough data to display analytics. Complete some study sessions first!</p>
      </div>
    );
  }

  return (
    <div className="pb-10 animate-in fade-in duration-500">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">Productivity Analytics</h1>
        <p className="text-text-muted">Analyze your study patterns and efficiency.</p>
      </header>

      <div className="grid gap-8">
        {/* Study Time Chart */}
        <div className="bg-surface border border-slate-700/50 p-6 rounded-2xl shadow-lg h-[400px]">
          <h3 className="text-lg font-semibold mb-6">Study Time (Last 7 Days)</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="displayDate" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} tickMargin={10} axisLine={false} />
              <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                itemStyle={{ color: '#3b82f6' }}
                cursor={{ fill: '#334155', opacity: 0.4 }}
              />
              <Bar dataKey="studyMinutes" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Minutes Studied" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Efficiency Trend Line */}
        <div className="bg-surface border border-slate-700/50 p-6 rounded-2xl shadow-lg h-[350px]">
          <h3 className="text-lg font-semibold mb-6">Cognitive Efficiency Trend</h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="displayDate" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} tickMargin={10} axisLine={false} />
              <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                itemStyle={{ color: '#22c55e' }}
              />
              <Line 
                type="monotone" 
                dataKey="efficiency" 
                stroke="#22c55e" 
                strokeWidth={3}
                dot={{ fill: '#22c55e', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
                name="Efficiency Score"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
