'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppData, PlanData, AnalysisData, KPIData, Action } from '@/types';

const initialData: AppData = {
  plan: {
    startDate: '',
    endDate: '',
    teamName: '',
    targetRevenue: 0,
    targetDeals: 0,
    targetNewCustomers: 0,
    keyInitiatives: '',
    targetMarket: '',
  },
  analysis: {
    marketTrends: '',
    competition: '',
    strengths: '',
    weaknesses: '',
    opportunities: '',
    threats: '',
    challenges: '',
  },
  kpi: {
    targetAppointments: 0,
    targetMeetings: 0,
    targetProposals: 0,
    targetApptRate: 0,
    targetMeetingRate: 0,
    targetCloseRate: 0,
    actualRevenue: 0,
    actualDeals: 0,
    actualNewCustomers: 0,
    actualAppointments: 0,
    actualMeetings: 0,
    actualProposals: 0,
  },
  actions: [],
};

interface DataContextType {
  data: AppData;
  updatePlan: (plan: PlanData) => void;
  updateAnalysis: (analysis: AnalysisData) => void;
  updateKPI: (kpi: KPIData) => void;
  addAction: (action: Omit<Action, 'id'>) => void;
  toggleAction: (id: number) => void;
  deleteAction: (id: number) => void;
  exportData: () => void;
  importData: (jsonData: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(initialData);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('salesKPIData');
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch {
        console.error('Failed to parse saved data');
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('salesKPIData', JSON.stringify(data));
    }
  }, [data, isLoaded]);

  const updatePlan = (plan: PlanData) => {
    setData(prev => ({ ...prev, plan }));
  };

  const updateAnalysis = (analysis: AnalysisData) => {
    setData(prev => ({ ...prev, analysis }));
  };

  const updateKPI = (kpi: KPIData) => {
    setData(prev => ({ ...prev, kpi }));
  };

  const addAction = (action: Omit<Action, 'id'>) => {
    setData(prev => ({
      ...prev,
      actions: [...prev.actions, { ...action, id: Date.now() }],
    }));
  };

  const toggleAction = (id: number) => {
    setData(prev => ({
      ...prev,
      actions: prev.actions.map(a =>
        a.id === id ? { ...a, completed: !a.completed } : a
      ),
    }));
  };

  const deleteAction = (id: number) => {
    setData(prev => ({
      ...prev,
      actions: prev.actions.filter(a => a.id !== id),
    }));
  };

  const exportData = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sales-kpi-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (jsonData: string) => {
    try {
      const parsed = JSON.parse(jsonData);
      setData(parsed);
    } catch {
      alert('ファイルの読み込みに失敗しました');
    }
  };

  if (!isLoaded) {
    return null;
  }

  return (
    <DataContext.Provider
      value={{
        data,
        updatePlan,
        updateAnalysis,
        updateKPI,
        addAction,
        toggleAction,
        deleteAction,
        exportData,
        importData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
