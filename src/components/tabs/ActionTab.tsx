'use client';

import { useData } from '@/context/DataContext';
import { Action } from '@/types';
import { useState, useMemo, useRef } from 'react';

export default function ActionTab() {
  const { data, addAction, toggleAction, deleteAction, exportData, importData } = useData();
  const [newText, setNewText] = useState('');
  const [newPriority, setNewPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [newDue, setNewDue] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddAction = () => {
    if (!newText.trim()) return;
    addAction({
      text: newText.trim(),
      priority: newPriority,
      due: newDue,
      completed: false,
    });
    setNewText('');
    setNewDue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddAction();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      importData(content);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const sortedActions = useMemo(() => {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return [...data.actions].sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
  }, [data.actions]);

  const metrics = useMemo(() => {
    const { plan, kpi } = data;
    const calcRate = (actual: number, target: number) =>
      target > 0 ? Math.round((actual / target) * 100) : 0;

    return {
      revenue: calcRate(kpi.actualRevenue, plan.targetRevenue),
      deals: calcRate(kpi.actualDeals, plan.targetDeals),
      customers: calcRate(kpi.actualNewCustomers, plan.targetNewCustomers),
      appointments: calcRate(kpi.actualAppointments, kpi.targetAppointments),
    };
  }, [data]);

  const recommendations = useMemo(() => {
    const items: { text: string; priority: 'high' | 'medium' | 'low' }[] = [];

    if (metrics.appointments < 80) {
      items.push({
        text: 'アポイント獲得数を増やす：コール数の増加またはメール配信の強化',
        priority: metrics.appointments < 50 ? 'high' : 'medium',
      });
    }

    if (metrics.deals < 80) {
      items.push({
        text: '成約率向上：提案書の質の見直し、クロージング研修の実施',
        priority: metrics.deals < 50 ? 'high' : 'medium',
      });
    }

    if (metrics.customers < 80) {
      items.push({
        text: '新規顧客開拓：新規リードソースの開拓、展示会・セミナーへの参加',
        priority: metrics.customers < 50 ? 'high' : 'medium',
      });
    }

    if (metrics.revenue < 80) {
      items.push({
        text: '客単価向上：アップセル・クロスセル機会の特定',
        priority: 'medium',
      });
    }

    if (items.length === 0) {
      items.push({
        text: '現在の施策を継続し、さらなる成長機会を探索してください',
        priority: 'low',
      });
    }

    return items;
  }, [metrics]);

  const addRecommendedAction = (text: string, priority: 'high' | 'medium' | 'low') => {
    addAction({
      text,
      priority,
      due: '',
      completed: false,
    });
  };

  const getPriorityBadge = (priority: string) => {
    const styles = {
      high: 'bg-red-500/20 text-red-400',
      medium: 'bg-yellow-500/20 text-yellow-400',
      low: 'bg-green-500/20 text-green-400',
    };
    const labels = { high: '高', medium: '中', low: '低' };
    return (
      <span className={`px-2 py-1 rounded text-xs ${styles[priority as keyof typeof styles]}`}>
        {labels[priority as keyof typeof labels]}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="card-title">アクションアイテム追加</h2>
        <div className="flex flex-wrap gap-3">
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="アクション内容を入力"
            className="flex-1 min-w-[200px] px-4 py-3 bg-black/30 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-cyan-400"
          />
          <select
            value={newPriority}
            onChange={(e) => setNewPriority(e.target.value as 'high' | 'medium' | 'low')}
            className="px-4 py-3 bg-black/30 border border-white/10 rounded-lg text-white focus:outline-none focus:border-cyan-400"
          >
            <option value="high">高優先度</option>
            <option value="medium">中優先度</option>
            <option value="low">低優先度</option>
          </select>
          <input
            type="date"
            value={newDue}
            onChange={(e) => setNewDue(e.target.value)}
            className="px-4 py-3 bg-black/30 border border-white/10 rounded-lg text-white focus:outline-none focus:border-cyan-400"
          />
          <button onClick={handleAddAction} className="btn-primary">
            追加
          </button>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">推奨アクション（差分分析に基づく）</h2>
        <div className="space-y-3">
          {recommendations.map((rec, i) => (
            <div key={i} className="flex items-center gap-3 p-4 bg-black/20 rounded-lg">
              {getPriorityBadge(rec.priority)}
              <span className="flex-1 text-gray-300">{rec.text}</span>
              <button
                onClick={() => addRecommendedAction(rec.text, rec.priority)}
                className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded text-sm transition"
              >
                追加
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">アクションリスト</h2>
        {sortedActions.length === 0 ? (
          <p className="text-gray-500 text-center py-10">
            アクションアイテムがありません。上のフォームから追加してください。
          </p>
        ) : (
          <ul className="space-y-2">
            {sortedActions.map((action) => (
              <li
                key={action.id}
                className={`flex items-center gap-3 p-4 bg-black/20 rounded-lg transition ${
                  action.completed ? 'opacity-50' : ''
                }`}
              >
                <button
                  onClick={() => toggleAction(action.id)}
                  className={`w-6 h-6 rounded border-2 flex items-center justify-center flex-shrink-0 transition ${
                    action.completed
                      ? 'bg-cyan-400 border-cyan-400'
                      : 'border-cyan-400 hover:bg-cyan-400/20'
                  }`}
                >
                  {action.completed && <span className="text-[#1a1a2e] font-bold text-sm">✓</span>}
                </button>
                <span className={`flex-1 ${action.completed ? 'line-through text-gray-500' : ''}`}>
                  {action.text}
                </span>
                {getPriorityBadge(action.priority)}
                {action.due && <span className="text-gray-500 text-sm">{action.due}</span>}
                <button
                  onClick={() => deleteAction(action.id)}
                  className="text-red-400 hover:text-red-300 px-2"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex gap-3">
        <button onClick={exportData} className="btn-secondary">
          データをエクスポート
        </button>
        <button onClick={() => fileInputRef.current?.click()} className="btn-secondary">
          データをインポート
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    </div>
  );
}
