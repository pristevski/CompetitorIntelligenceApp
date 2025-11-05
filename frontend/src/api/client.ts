import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Types
export interface Competitor {
  id: number;
  name: string;
  revenue_year1?: number;
  revenue_year2?: number;
  revenue_year3?: number;
  employees?: number;
  years_in_operation?: number;
  description?: string;
  website?: string;
  headquarters?: string;
  created_at: string;
  updated_at: string;
}

export interface Person {
  id: number;
  competitor_id: number;
  name: string;
  role: string;
  title?: string;
  tenure_years?: number;
  status: string;
  joined_date?: string;
  left_date?: string;
  notes?: string;
  linkedin_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Customer {
  id: number;
  competitor_id: number;
  company_name: string;
  source_type: string;
  source_url?: string;
  description?: string;
  sentiment?: string;
  sentiment_notes?: string;
  industry?: string;
  date_added: string;
  created_at: string;
  updated_at: string;
}

export interface NewsArticle {
  id: number;
  competitor_id: number;
  title: string;
  source?: string;
  url?: string;
  published_date?: string;
  summary?: string;
  category?: string;
  sentiment?: string;
  created_at: string;
  updated_at: string;
}

export interface SWOT {
  id: number;
  competitor_id: number;
  strengths?: string;
  weaknesses?: string;
  opportunities?: string;
  threats?: string;
  last_updated: string;
  created_at: string;
}

export interface TechStack {
  id: number;
  competitor_id: number;
  technology_name: string;
  category?: string;
  description?: string;
  source?: string;
  confidence_level?: string;
  created_at: string;
  updated_at: string;
}

export interface BattleCard {
  id: number;
  competitor_id: number;
  category: string;
  title: string;
  content: string;
  talking_points?: string;
  order_index: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CompetitorDetail extends Competitor {
  people: Person[];
  customers: Customer[];
  news_articles: NewsArticle[];
  swot?: SWOT;
  tech_stack: TechStack[];
  battle_cards: BattleCard[];
}

// API Functions
export const competitorApi = {
  list: () => apiClient.get<Competitor[]>('/api/competitors'),
  get: (id: number) => apiClient.get<CompetitorDetail>(`/api/competitors/${id}`),
  create: (data: Partial<Competitor>) => apiClient.post<Competitor>('/api/competitors', data),
  update: (id: number, data: Partial<Competitor>) =>
    apiClient.put<Competitor>(`/api/competitors/${id}`, data),
  delete: (id: number) => apiClient.delete(`/api/competitors/${id}`),
};

export const peopleApi = {
  list: (competitorId: number) =>
    apiClient.get<Person[]>(`/api/competitors/${competitorId}/people`),
  create: (data: Partial<Person> & { competitor_id: number }) =>
    apiClient.post<Person>('/api/people', data),
  update: (id: number, data: Partial<Person>) =>
    apiClient.put<Person>(`/api/people/${id}`, data),
  delete: (id: number) => apiClient.delete(`/api/people/${id}`),
};

export const customerApi = {
  list: (competitorId: number) =>
    apiClient.get<Customer[]>(`/api/competitors/${competitorId}/customers`),
  create: (data: Partial<Customer> & { competitor_id: number }) =>
    apiClient.post<Customer>('/api/customers', data),
  update: (id: number, data: Partial<Customer>) =>
    apiClient.put<Customer>(`/api/customers/${id}`, data),
  delete: (id: number) => apiClient.delete(`/api/customers/${id}`),
};

export const newsApi = {
  list: (competitorId: number) =>
    apiClient.get<NewsArticle[]>(`/api/competitors/${competitorId}/news`),
  create: (data: Partial<NewsArticle> & { competitor_id: number }) =>
    apiClient.post<NewsArticle>('/api/news', data),
  update: (id: number, data: Partial<NewsArticle>) =>
    apiClient.put<NewsArticle>(`/api/news/${id}`, data),
  delete: (id: number) => apiClient.delete(`/api/news/${id}`),
};

export const swotApi = {
  get: (competitorId: number) =>
    apiClient.get<SWOT>(`/api/competitors/${competitorId}/swot`),
  create: (data: Partial<SWOT> & { competitor_id: number }) =>
    apiClient.post<SWOT>('/api/swot', data),
  update: (id: number, data: Partial<SWOT>) =>
    apiClient.put<SWOT>(`/api/swot/${id}`, data),
  delete: (id: number) => apiClient.delete(`/api/swot/${id}`),
};

export const techStackApi = {
  list: (competitorId: number) =>
    apiClient.get<TechStack[]>(`/api/competitors/${competitorId}/tech-stack`),
  create: (data: Partial<TechStack> & { competitor_id: number }) =>
    apiClient.post<TechStack>('/api/tech-stack', data),
  update: (id: number, data: Partial<TechStack>) =>
    apiClient.put<TechStack>(`/api/tech-stack/${id}`, data),
  delete: (id: number) => apiClient.delete(`/api/tech-stack/${id}`),
};

export const battleCardApi = {
  list: (competitorId: number, category?: string) => {
    const params = category ? { category } : {};
    return apiClient.get<BattleCard[]>(`/api/competitors/${competitorId}/battle-cards`, { params });
  },
  create: (data: Partial<BattleCard> & { competitor_id: number }) =>
    apiClient.post<BattleCard>('/api/battle-cards', data),
  update: (id: number, data: Partial<BattleCard>) =>
    apiClient.put<BattleCard>(`/api/battle-cards/${id}`, data),
  delete: (id: number) => apiClient.delete(`/api/battle-cards/${id}`),
};
