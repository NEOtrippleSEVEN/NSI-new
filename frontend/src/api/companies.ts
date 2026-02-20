import type { Company } from '../types/api';
import { apiClient } from './client';

// Mock data used when the backend API is not available
const MOCK_COMPANIES: Company[] = [
  {
    id: '1',
    name: 'Climeworks',
    sector: 'Climate Tech',
    stage: 'Series C',
    country: 'Switzerland',
    description: 'Direct air capture technology for removing CO2 from the atmosphere.',
    website: 'https://climeworks.com',
    employees: 350,
    founded_year: 2009,
    hq_city: 'Zurich',
    star_score: 87,
  },
  {
    id: '2',
    name: 'Anduril Industries',
    sector: 'Defense Tech',
    stage: 'Series E',
    country: 'United States',
    description: 'Building next-generation defense capabilities using AI and autonomous systems.',
    website: 'https://anduril.com',
    employees: 2500,
    founded_year: 2017,
    hq_city: 'Costa Mesa',
    star_score: 92,
  },
  {
    id: '3',
    name: 'Cohere',
    sector: 'Applied AI',
    stage: 'Series C',
    country: 'Canada',
    description: 'Enterprise AI platform providing large language models for business applications.',
    website: 'https://cohere.com',
    employees: 450,
    founded_year: 2019,
    hq_city: 'Toronto',
    star_score: 85,
  },
  {
    id: '4',
    name: 'Northvolt',
    sector: 'Climate Tech',
    stage: 'Growth',
    country: 'Sweden',
    description: 'European battery manufacturer building sustainable lithium-ion battery cells.',
    website: 'https://northvolt.com',
    employees: 5000,
    founded_year: 2016,
    hq_city: 'Stockholm',
    star_score: 78,
  },
  {
    id: '5',
    name: 'Shield AI',
    sector: 'Defense Tech',
    stage: 'Series F',
    country: 'United States',
    description: 'Building AI pilots for defense and commercial aviation applications.',
    website: 'https://shield.ai',
    employees: 800,
    founded_year: 2015,
    hq_city: 'San Diego',
    star_score: 88,
  },
  {
    id: '6',
    name: 'Mistral AI',
    sector: 'Applied AI',
    stage: 'Series B',
    country: 'France',
    description: 'Open-source large language models for enterprise and developer use.',
    website: 'https://mistral.ai',
    employees: 60,
    founded_year: 2023,
    hq_city: 'Paris',
    star_score: 91,
  },
  {
    id: '7',
    name: 'Redwood Materials',
    sector: 'Climate Tech',
    stage: 'Series D',
    country: 'United States',
    description: 'Battery recycling and circular supply chain for sustainable energy storage.',
    website: 'https://redwoodmaterials.com',
    employees: 800,
    founded_year: 2017,
    hq_city: 'Carson City',
    star_score: 82,
  },
  {
    id: '8',
    name: 'Helsing',
    sector: 'Defense Tech',
    stage: 'Series B',
    country: 'Germany',
    description: 'AI-powered software for defense and national security applications in Europe.',
    website: 'https://helsing.ai',
    employees: 300,
    founded_year: 2021,
    hq_city: 'Munich',
    star_score: 84,
  },
  {
    id: '9',
    name: 'Runway',
    sector: 'Applied AI',
    stage: 'Series C',
    country: 'United States',
    description: 'AI-powered creative tools for video generation and editing.',
    website: 'https://runwayml.com',
    employees: 150,
    founded_year: 2018,
    hq_city: 'New York',
    star_score: 79,
  },
  {
    id: '10',
    name: 'Carbon Clean',
    sector: 'Climate Tech',
    stage: 'Series B',
    country: 'United Kingdom',
    description: 'Industrial carbon capture solutions for hard-to-abate sectors.',
    website: 'https://carbonclean.com',
    employees: 200,
    founded_year: 2009,
    hq_city: 'London',
    star_score: 76,
  },
];

export async function fetchCompanies(): Promise<Company[]> {
  try {
    return await apiClient.get<Company[]>('/companies');
  } catch {
    // Fallback to mock data when API is unavailable
    return MOCK_COMPANIES;
  }
}

export async function fetchCompanyById(id: string): Promise<Company | null> {
  try {
    return await apiClient.get<Company>(`/companies/${id}`);
  } catch {
    // Fallback to mock data
    return MOCK_COMPANIES.find((c) => c.id === id) ?? null;
  }
}
