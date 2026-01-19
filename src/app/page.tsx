'use client';

import { useState } from 'react';
import { DataProvider } from '@/context/DataContext';
import PlanTab from '@/components/tabs/PlanTab';
import AnalysisTab from '@/components/tabs/AnalysisTab';
import KPITab from '@/components/tabs/KPITab';
import GapTab from '@/components/tabs/GapTab';
import ActionTab from '@/components/tabs/ActionTab';
import { TabType } from '@/types';

const tabs: { id: TabType; label: string }[] = [
  { id: 'plan', label: '1. 計画骨子' },
  { id: 'analysis', label: '2. 現場分析' },
  { id: 'kpi', label: '3. KPI設定' },
  { id: 'gap', label: '4. 差分分析' },
  { id: 'action', label: '5. 行動管理' },
];

function TabContent({ activeTab }: { activeTab: TabType }) {
  switch (activeTab) {
    case 'plan':
      return <PlanTab />;
    case 'analysis':
      return <AnalysisTab />;
    case 'kpi':
      return <KPITab />;
    case 'gap':
      return <GapTab />;
    case 'action':
      return <ActionTab />;
    default:
      return null;
  }
}

function AppContent() {
  const [activeTab, setActiveTab] = useState<TabType>('plan');

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <header className="text-center py-8 border-b border-white/10 mb-8">
          <h1 className="text-3xl font-bold text-cyan-400 mb-2">
            営業KPI管理・計画システム
          </h1>
          <p className="text-gray-500">
            計画策定 → 現場分析 → KPI設定 → 差分分析 → 行動管理
          </p>
        </header>

        <div className="flex flex-wrap gap-3 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <main>
          <TabContent activeTab={activeTab} />
        </main>

        <footer className="text-center text-gray-600 py-8 mt-12 border-t border-white/10">
          <p>営業KPI管理・計画システム プロトタイプ</p>
        </footer>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
}
