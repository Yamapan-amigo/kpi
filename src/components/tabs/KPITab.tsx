'use client';

import { useData } from '@/context/DataContext';
import { KPIData } from '@/types';
import { useState, useEffect } from 'react';

export default function KPITab() {
  const { data, updateKPI } = useData();
  const [form, setForm] = useState<KPIData>(data.kpi);

  useEffect(() => {
    setForm(data.kpi);
  }, [data.kpi]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
  };

  const handleSave = () => {
    updateKPI(form);
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="card-title">活動KPI（月間目標）</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="form-group">
            <label>目標アポイント数/月</label>
            <input
              type="number"
              name="targetAppointments"
              value={form.targetAppointments || ''}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="例：40"
            />
          </div>
          <div className="form-group">
            <label>目標商談数/月</label>
            <input
              type="number"
              name="targetMeetings"
              value={form.targetMeetings || ''}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="例：30"
            />
          </div>
          <div className="form-group">
            <label>目標提案数/月</label>
            <input
              type="number"
              name="targetProposals"
              value={form.targetProposals || ''}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="例：20"
            />
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">効率KPI（目標転換率）</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="form-group">
            <label>目標アポ獲得率（%）</label>
            <input
              type="number"
              name="targetApptRate"
              value={form.targetApptRate || ''}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="例：15"
            />
          </div>
          <div className="form-group">
            <label>目標商談化率（%）</label>
            <input
              type="number"
              name="targetMeetingRate"
              value={form.targetMeetingRate || ''}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="例：60"
            />
          </div>
          <div className="form-group">
            <label>目標成約率（%）</label>
            <input
              type="number"
              name="targetCloseRate"
              value={form.targetCloseRate || ''}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="例：30"
            />
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">現在の実績入力</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="form-group">
            <label>現在の売上（万円）</label>
            <input
              type="number"
              name="actualRevenue"
              value={form.actualRevenue || ''}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="例：2500"
            />
          </div>
          <div className="form-group">
            <label>現在の成約件数</label>
            <input
              type="number"
              name="actualDeals"
              value={form.actualDeals || ''}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="例：22"
            />
          </div>
          <div className="form-group">
            <label>現在の新規顧客数</label>
            <input
              type="number"
              name="actualNewCustomers"
              value={form.actualNewCustomers || ''}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="例：8"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div className="form-group">
            <label>今月のアポイント数</label>
            <input
              type="number"
              name="actualAppointments"
              value={form.actualAppointments || ''}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="例：35"
            />
          </div>
          <div className="form-group">
            <label>今月の商談数</label>
            <input
              type="number"
              name="actualMeetings"
              value={form.actualMeetings || ''}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="例：25"
            />
          </div>
          <div className="form-group">
            <label>今月の提案数</label>
            <input
              type="number"
              name="actualProposals"
              value={form.actualProposals || ''}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="例：15"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
