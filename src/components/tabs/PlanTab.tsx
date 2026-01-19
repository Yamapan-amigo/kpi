'use client';

import { useData } from '@/context/DataContext';
import { PlanData } from '@/types';
import { useState, useEffect } from 'react';

export default function PlanTab() {
  const { data, updatePlan } = useData();
  const [form, setForm] = useState<PlanData>(data.plan);

  useEffect(() => {
    setForm(data.plan);
  }, [data.plan]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const newValue = type === 'number' ? (parseFloat(value) || 0) : value;
    setForm(prev => ({ ...prev, [name]: newValue }));
  };

  const handleSave = () => {
    updatePlan(form);
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="card-title">計画期間・基本情報</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="form-group">
            <label>計画期間（開始）</label>
            <input
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
              onBlur={handleSave}
            />
          </div>
          <div className="form-group">
            <label>計画期間（終了）</label>
            <input
              type="date"
              name="endDate"
              value={form.endDate}
              onChange={handleChange}
              onBlur={handleSave}
            />
          </div>
          <div className="form-group">
            <label>担当チーム/部署</label>
            <input
              type="text"
              name="teamName"
              value={form.teamName}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="例：営業1課"
            />
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">売上目標</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="form-group">
            <label>目標売上（万円）</label>
            <input
              type="number"
              name="targetRevenue"
              value={form.targetRevenue || ''}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="例：5000"
            />
          </div>
          <div className="form-group">
            <label>目標成約件数</label>
            <input
              type="number"
              name="targetDeals"
              value={form.targetDeals || ''}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="例：50"
            />
          </div>
          <div className="form-group">
            <label>目標新規顧客数</label>
            <input
              type="number"
              name="targetNewCustomers"
              value={form.targetNewCustomers || ''}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="例：20"
            />
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">戦略方針</h2>
        <div className="form-group">
          <label>重点施策</label>
          <textarea
            name="keyInitiatives"
            value={form.keyInitiatives}
            onChange={handleChange}
            onBlur={handleSave}
            placeholder="例：新規開拓の強化、既存顧客のアップセル推進"
          />
        </div>
        <div className="form-group">
          <label>ターゲット市場・顧客</label>
          <textarea
            name="targetMarket"
            value={form.targetMarket}
            onChange={handleChange}
            onBlur={handleSave}
            placeholder="例：中堅製造業、従業員100-500名規模"
          />
        </div>
      </div>
    </div>
  );
}
