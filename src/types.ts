export interface Legislator {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  party: string;
  state: string;
  district?: string;
  chamber: 'house' | 'senate';
  photoUrl?: string;
  phone?: string;
  website?: string;
  termStart?: string;
  termEnd?: string;
}

export interface Bill {
  id: string;
  billNumber: string;
  title: string;
  description?: string;
  sponsor?: string;
  introducedDate?: string;
  status: string;
  chamber: 'house' | 'senate';
  subjects?: string[];
  url?: string;
}

export interface Vote {
  id: string;
  billId?: string;
  billNumber?: string;
  question: string;
  chamber: 'house' | 'senate';
  date: string;
  result: string;
  yeas: number;
  nays: number;
  present?: number;
  notVoting?: number;
  url?: string;
}

export interface Committee {
  id: string;
  name: string;
  chamber: 'house' | 'senate' | 'joint';
  type: string;
  url?: string;
  members?: Array<{
    legislatorId: string;
    name: string;
    role?: string;
  }>;
}

export interface PoliticalDataConfig {
  apiKey?: string;
  baseUrl: string;
}
