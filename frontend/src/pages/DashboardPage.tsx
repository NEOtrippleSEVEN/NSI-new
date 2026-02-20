import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchCompanies } from '../api/companies';
import type { Company } from '../types/api';

const SECTOR_COLORS: Record<string, string> = {
  'Climate Tech': 'bg-emerald-500/20 text-emerald-400',
  'Applied AI': 'bg-blue-500/20 text-blue-400',
  'Defense Tech': 'bg-orange-500/20 text-orange-400',
};

export default function DashboardPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompanies()
      .then(setCompanies)
      .finally(() => setLoading(false));
  }, []);

  const sectorCounts = companies.reduce<Record<string, number>>((acc, c) => {
    acc[c.sector] = (acc[c.sector] || 0) + 1;
    return acc;
  }, {});

  const topCompanies = [...companies]
    .sort((a, b) => (b.star_score ?? 0) - (a.star_score ?? 0))
    .slice(0, 5);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-2">Dashboard</h1>
      <p className="text-gray-400 mb-8">Investment pipeline overview</p>

      {/* Metric cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MetricCard label="Total Companies" value={loading ? '—' : String(companies.length)} />
        <MetricCard label="Climate Tech" value={loading ? '—' : String(sectorCounts['Climate Tech'] ?? 0)} />
        <MetricCard label="Applied AI" value={loading ? '—' : String(sectorCounts['Applied AI'] ?? 0)} />
        <MetricCard label="Defense Tech" value={loading ? '—' : String(sectorCounts['Defense Tech'] ?? 0)} />
      </div>

      {/* Top rated companies */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Top Rated Companies</h2>
          <Link to="/companies" className="text-sm text-blue-400 hover:text-blue-300">
            View all →
          </Link>
        </div>
        {loading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-gray-800 rounded-lg animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {topCompanies.map((company) => (
              <Link
                key={company.id}
                to={`/companies/${company.id}`}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-800 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-white font-medium">{company.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${SECTOR_COLORS[company.sector] ?? 'bg-gray-700 text-gray-300'}`}>
                    {company.sector}
                  </span>
                </div>
                <span className="text-sm text-gray-400">
                  STAR {company.star_score ?? '—'}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <div className="text-sm text-gray-400 mb-1">{label}</div>
      <div className="text-2xl font-bold text-white">{value}</div>
    </div>
  );
}
