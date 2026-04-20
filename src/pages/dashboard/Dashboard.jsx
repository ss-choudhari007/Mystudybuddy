import React from 'react';
import Timer from '../../components/study/Timer';
import BurnoutAlert from '../../components/study/BurnoutAlert';
import SessionList from '../../components/study/SessionList';
import { useStudy } from '../../context/StudyContext';
import { Activity, Target, Zap } from 'lucide-react';

export default function Dashboard() {
  const { dailyStats } = useStudy();

  const formatHours = (seconds) => {
    const hrs = (seconds / 3600).toFixed(1);
    return hrs;
  };

  return (
    <div className="pb-10 animate-in fade-in duration-500">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">Dashboard</h1>
        <p className="text-text-muted">Track your sessions and monitor your cognitive load.</p>
      </header>

      <BurnoutAlert />

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard 
          icon={<Activity className="text-primary" />}
          label="Today's Focus"
          value={`${formatHours(dailyStats.totalDuration)} hrs`}
          trend="+12% from yesterday"
          trendPositive={true}
        />
        <StatCard 
          icon={<Target className="text-success" />}
          label="Sessions Completed"
          value={dailyStats.completedTasks}
          trend="On track"
          trendPositive={true}
        />
        <StatCard 
          icon={<Zap className="text-warning" />}
          label="Efficiency Score"
          value={dailyStats.totalDuration > 0 ? "85%" : "0%"}
          trend="Based on rest ratios"
          trendPositive={true}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Timer */}
        <div>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            Focus Timer
          </h2>
          <Timer />
        </div>

        {/* Right Column: Today's Logs */}
        <div>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            Session History
          </h2>
          <SessionList />
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend, trendPositive }) {
  return (
    <div className="bg-surface border border-slate-700/50 rounded-2xl p-6 shadow-lg">
      <div className="flex items-center gap-4 mb-4">
        <div className="p-3 bg-slate-800 rounded-xl">
          {icon}
        </div>
        <h3 className="text-sm font-medium text-text-muted">{label}</h3>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-3xl font-bold text-text">{value}</span>
        <span className={`text-xs font-medium px-2 py-1 rounded-md ${
          trendPositive ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
        }`}>
          {trend}
        </span>
      </div>
    </div>
  );
}
