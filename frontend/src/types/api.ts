export interface Company {
  id: string;
  name: string;
  sector: string;
  stage: string;
  country: string;
  description?: string;
  website?: string;
  employees?: number;
  founded_year?: number;
  hq_city?: string;
  star_score?: number;
  logo_url?: string;
}

export interface Signal {
  id: string;
  company_id: string;
  type: string;
  category: string;
  title: string;
  description: string;
  confidence: 'low' | 'medium' | 'high';
  created_at: string;
}

export interface User {
  id: string;
  email: string;
  full_name: string;
  tier: 'free' | 'starter' | 'professional' | 'enterprise';
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
  token_type: string;
}

export interface ApiError {
  detail: string;
  status_code: number;
}
