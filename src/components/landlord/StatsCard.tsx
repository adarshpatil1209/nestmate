import { ReactNode } from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: string;
  trendUp?: boolean;
}

export function StatsCard({ title, value, icon, trend, trendUp }: StatsCardProps) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">
          {icon}
        </div>
        {trend && (
          <div className={`px-2 py-1 rounded-md text-xs font-bold ${trendUp ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
            {trendUp ? '↑' : '↓'} {trend}
          </div>
        )}
      </div>
      <h3 className="text-slate-500 font-medium mb-1">{title}</h3>
      <div className="text-3xl font-black text-slate-900">{value}</div>
    </div>
  );
}