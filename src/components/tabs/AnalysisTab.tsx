'use client';

import { useData } from '@/context/DataContext';
import { AnalysisData } from '@/types';
import { useState, useEffect } from 'react';

export default function AnalysisTab() {
  const { data, updateAnalysis } = useData();
  const [form, setForm] = useState<AnalysisData>(data.analysis);

  useEffect(() => {
    setForm(data.analysis);
  }, [data.analysis]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    updateAnalysis(form);
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="card-title">市場環境分析</h2>
        <div className="form-group">
          <label>市場動向</label>
          <textarea
            name="marketTrends"
            value={form.marketTrends}
            onChange={handleChange}
            onBlur={handleSave}
            placeholder="市場の成長性、トレンド、変化など"
          />
        </div>
        <div className="form-group">
          <label>競合状況</label>
          <textarea
            name="competition"
            value={form.competition}
            onChange={handleChange}
            onBlur={handleSave}
            placeholder="主要競合、競合の動き、差別化ポイントなど"
          />
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">SWOT分析</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="form-group">
            <label className="text-green-400">強み (Strengths)</label>
            <textarea
              name="strengths"
              value={form.strengths}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="自社・チームの強み"
            />
          </div>
          <div className="form-group">
            <label className="text-red-400">弱み (Weaknesses)</label>
            <textarea
              name="weaknesses"
              value={form.weaknesses}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="改善が必要な点"
            />
          </div>
          <div className="form-group">
            <label className="text-blue-400">機会 (Opportunities)</label>
            <textarea
              name="opportunities"
              value={form.opportunities}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="活用できる外部環境"
            />
          </div>
          <div className="form-group">
            <label className="text-yellow-400">脅威 (Threats)</label>
            <textarea
              name="threats"
              value={form.threats}
              onChange={handleChange}
              onBlur={handleSave}
              placeholder="注意すべきリスク"
            />
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">現状の課題</h2>
        <div className="form-group">
          <label>主要課題</label>
          <textarea
            name="challenges"
            value={form.challenges}
            onChange={handleChange}
            onBlur={handleSave}
            placeholder="現在直面している課題、ボトルネックなど"
            className="min-h-[150px]"
          />
        </div>
      </div>
    </div>
  );
}
