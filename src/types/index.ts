export interface PlanData {
  startDate: string;
  endDate: string;
  teamName: string;
  targetRevenue: number;
  targetDeals: number;
  targetNewCustomers: number;
  keyInitiatives: string;
  targetMarket: string;
}

export interface AnalysisData {
  marketTrends: string;
  competition: string;
  strengths: string;
  weaknesses: string;
  opportunities: string;
  threats: string;
  challenges: string;
}

export interface KPIData {
  targetAppointments: number;
  targetMeetings: number;
  targetProposals: number;
  targetApptRate: number;
  targetMeetingRate: number;
  targetCloseRate: number;
  actualRevenue: number;
  actualDeals: number;
  actualNewCustomers: number;
  actualAppointments: number;
  actualMeetings: number;
  actualProposals: number;
}

export interface Action {
  id: number;
  text: string;
  priority: 'high' | 'medium' | 'low';
  due: string;
  completed: boolean;
}

export interface AppData {
  plan: PlanData;
  analysis: AnalysisData;
  kpi: KPIData;
  actions: Action[];
}

export type TabType = 'plan' | 'analysis' | 'kpi' | 'gap' | 'action';
