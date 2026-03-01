export type ViewType = 'dashboard' | 'pipeline' | 'calendar' | 'listings' | 'settings';

export interface Property {
  id: string;
  address: string;
  unit: string;
  neighborhood: string;
  rent: number;
  status: 'live' | 'draft' | 'off-market';
  image: string;
  views: string;
  inquiries: number;
  qualified: number;
}

export interface Lead {
  id: string;
  name: string;
  source: 'streeteasy' | 'zillow' | 'direct';
  time: string;
  message: string;
  status: 'new' | 'vetting' | 'review' | 'active';
  aiStatus?: string;
  checks?: {
    identity: 'checked' | 'pending' | 'failed';
    income: 'verified' | 'pending' | 'failed';
    credit: 'reviewing' | 'pending' | 'passed';
  };
  progress?: number;
  rentCoverage?: string;
  creditScore?: number;
  income?: string;
  tenancyStatus?: string;
  rentStatus?: string;
  leaseEnd?: string;
  ticket?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  type: 'viewing' | 'movein' | 'moveout' | 'payment' | 'other';
  date: string;
  time?: string;
  unit?: string;
}
