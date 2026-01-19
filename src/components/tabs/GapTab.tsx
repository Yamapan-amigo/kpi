'use client';

import { useData } from '@/context/DataContext';
import { useMemo } from 'react';

interface KPICardProps {
  title: string;
  rate: number;
  target: number;
  unit: string;
}

function KPICard({ title, rate, target, unit }: KPICardProps) {
  const getProgressColor = (rate: number) => {
    if (rate >= 80) return 'bg-gradient-to-r from-cyan-400 to-green-400';
    if (rate >= 50) return 'bg-gradient-to-r from-yellow-400 to-orange-400';
    return 'bg-gradient-to-r from-red-500 to-red-400';
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-5 text-center">
      <h3 className="text-gray-400 text-sm mb-2">{title}</h3>
      <div className="text-3xl font-bold text-cyan-400">{rate}%</div>
      <div className="text-gray-500 text-sm mt-1">目標: {target}{unit}</div>
      <div className="h-2 bg-white/10 rounded-full mt-3 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${getProgressColor(rate)}`}
          style={{ width: `${Math.min(rate, 100)}%` }}
        />
      </div>
    </div>
  );
}

export default function GapTab() {
  const { data } = useData();

  const metrics = useMemo(() => {
    const { plan, kpi } = data;

    const calcRate = (actual: number, target: number) =>
      target > 0 ? Math.round((actual / target) * 100) : 0;

    return {
      revenue: {
        rate: calcRate(kpi.actualRevenue, plan.targetRevenue),
        target: plan.targetRevenue,
        actual: kpi.actualRevenue,
      },
      deals: {
        rate: calcRate(kpi.actualDeals, plan.targetDeals),
        target: plan.targetDeals,
        actual: kpi.actualDeals,
      },
      customers: {
        rate: calcRate(kpi.actualNewCustomers, plan.targetNewCustomers),
        target: plan.targetNewCustomers,
        actual: kpi.actualNewCustomers,
      },
      appointments: {
        rate: calcRate(kpi.actualAppointments, kpi.targetAppointments),
        target: kpi.targetAppointments,
        actual: kpi.actualAppointments,
      },
      meetings: {
        rate: calcRate(kpi.actualMeetings, kpi.targetMeetings),
        target: kpi.targetMeetings,
        actual: kpi.actualMeetings,
      },
      proposals: {
        rate: calcRate(kpi.actualProposals, kpi.targetProposals),
        target: kpi.targetProposals,
        actual: kpi.actualProposals,
      },
    };
  }, [data]);

  const chartData = [
    { label: '売上', target: metrics.revenue.target, actual: metrics.revenue.actual },
    { label: '成約', target: metrics.deals.target, actual: metrics.deals.actual },
    { label: '新規', target: metrics.customers.target, actual: metrics.customers.actual },
    { label: 'アポ', target: metrics.appointments.target, actual: metrics.appointments.actual },
    { label: '商談', target: metrics.meetings.target, actual: metrics.meetings.actual },
    { label: '提案', target: metrics.proposals.target, actual: metrics.proposals.actual },
  ];

  const maxValue = Math.max(...chartData.map(d => Math.max(d.target, d.actual)), 1);

  const gapTableData = [
    { name: '売上（万円）', ...metrics.revenue },
    { name: '成約件数', ...metrics.deals },
    { name: '新規顧客数', ...metrics.customers },
    { name: 'アポイント数', ...metrics.appointments },
    { name: '商談数', ...metrics.meetings },
    { name: '提案数', ...metrics.proposals },
  ];

  const analysisComments = useMemo(() => {
    const comments: string[] = [];
    const { revenue, deals, customers, appointments } = metrics;

    if (revenue.rate < 50) {
      comments.push('売上が目標の50%未満です。早急な対策が必要です。');
    } else if (revenue.rate < 80) {
      comments.push(`売上は目標の${revenue.rate}%に達しています。追加施策の検討をお勧めします。`);
    } else {
      comments.push(`売上は順調に推移しています（達成率${revenue.rate}%）。`);
    }

    if (appointments.rate < deals.rate) {
      comments.push('アポイント獲得が成約率に対して少ない傾向にあります。リード獲得施策の強化を検討してください。');
    }

    if (customers.rate < deals.rate) {
      comments.push('既存顧客からの成約比率が高い傾向です。新規開拓にもリソースを配分することをお勧めします。');
    }

    const avgRate = (revenue.rate + deals.rate + customers.rate + appointments.rate) / 4;
    if (avgRate >= 80) {
      comments.push('全体的に良好なパフォーマンスです。この調子で継続してください。');
    }

    return comments;
  }, [metrics]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="売上達成率" rate={metrics.revenue.rate} target={metrics.revenue.target} unit="万円" />
        <KPICard title="成約件数達成率" rate={metrics.deals.rate} target={metrics.deals.target} unit="件" />
        <KPICard title="新規顧客達成率" rate={metrics.customers.rate} target={metrics.customers.target} unit="件" />
        <KPICard title="アポイント達成率" rate={metrics.appointments.rate} target={metrics.appointments.target} unit="件" />
      </div>

      <div className="card">
        <h2 className="card-title">目標vs実績 比較チャート</h2>
        <div className="bg-black/20 rounded-lg p-5">
          <div className="flex items-end justify-around h-64 pb-4">
            {chartData.map((d, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className="flex gap-1 items-end h-48">
                  <div
                    className="w-6 md:w-8 rounded-t bg-cyan-400/30 border border-cyan-400 transition-all duration-500"
                    style={{ height: `${(d.target / maxValue) * 180}px` }}
                    title={`目標: ${d.target}`}
                  />
                  <div
                    className="w-6 md:w-8 rounded-t bg-gradient-to-t from-cyan-600 to-cyan-400 transition-all duration-500"
                    style={{ height: `${(d.actual / maxValue) * 180}px` }}
                    title={`実績: ${d.actual}`}
                  />
                </div>
                <span className="text-gray-400 text-xs md:text-sm">{d.label}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <div className="w-4 h-4 rounded bg-cyan-400/30 border border-cyan-400" />
              <span>目標</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <div className="w-4 h-4 rounded bg-gradient-to-t from-cyan-600 to-cyan-400" />
              <span>実績</span>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">差分詳細</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-gray-400 text-left">
                <th className="pb-3 font-normal">指標</th>
                <th className="pb-3 font-normal">目標</th>
                <th className="pb-3 font-normal">実績</th>
                <th className="pb-3 font-normal">差分</th>
                <th className="pb-3 font-normal">達成率</th>
              </tr>
            </thead>
            <tbody>
              {gapTableData.map((row, i) => {
                const gap = row.actual - row.target;
                const isPositive = gap >= 0;
                return (
                  <tr key={i} className="border-t border-white/10">
                    <td className="py-3">{row.name}</td>
                    <td className="py-3">{row.target}</td>
                    <td className="py-3">{row.actual}</td>
                    <td className={`py-3 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                      {isPositive ? '+' : ''}{gap}
                    </td>
                    <td className={`py-3 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                      {row.rate}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">分析コメント</h2>
        <div className="space-y-3 text-gray-300">
          {analysisComments.length > 0 ? (
            analysisComments.map((comment, i) => (
              <p key={i}>• {comment}</p>
            ))
          ) : (
            <p className="text-gray-500">データを入力すると、差分に基づいた分析コメントが表示されます。</p>
          )}
        </div>
      </div>
    </div>
  );
}
