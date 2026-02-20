import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchCompanyById } from '../api/companies';
import type { Company } from '../types/api';

const SECTOR_COLORS: Record<string, string> = {
  'Climate Tech': 'bg-emerald-500/20 text-emerald-400',
  'Applied AI': 'bg-blue-500/20 text-blue-400',
  'Defense Tech': 'bg-orange-500/20 text-orange-400',
};

export default function CompanyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchCompanyById(id)
      .then((data) => {
        if (!data) {
          setError('Company not found');
        } else {
          setCompany(data);
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="p-8">
        <div className="h-4 w-32 bg-gray-800 rounded animate-pulse mb-6" />
        <div className="h-8 w-64 bg-gray-800 rounded animate-pulse mb-4" />
        <div className="h-4 w-96 bg-gray-800 rounded animate-pulse mb-8" />
        <div className="grid grid-cols-2 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-20 bg-gray-800 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (error || !company) {
    return (
      <div className="p-8">
        <Link to="/companies" className="text-sm text-blue-400 hover:text-blue-300 mb-6 inline-block">
          ← Back to Companies
        </Link>
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-12 text-center">
          <div className="text-4xl mb-4">⚠️</div>
          <h3 className="text-lg font-semibold text-white mb-2">Company not found</h3>
          <p className="text-gray-400 text-sm">{error ?? 'The requested company could not be loaded.'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      {/* Back link */}
      <Link to="/companies" className="text-sm text-blue-400 hover:text-blue-300 mb-6 inline-block">
        ← Back to Companies
      </Link>

      {/* Header */}
      <div className="flex items-start gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-white">{company.name}</h1>
            <span
              className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                SECTOR_COLORS[company.sector] ?? 'bg-gray-700 text-gray-300'
              }`}
            >
              {company.sector}
            </span>
          </div>
          {company.description && (
            <p className="text-gray-400 max-w-2xl">{company.description}</p>
          )}
        </div>
      </div>

      {/* Info grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <InfoCard label="Stage" value={company.stage} />
        <InfoCard label="Country" value={company.country} />
        {company.hq_city && <InfoCard label="HQ City" value={company.hq_city} />}
        {company.founded_year && <InfoCard label="Founded" value={String(company.founded_year)} />}
        {company.employees && <InfoCard label="Employees" value={company.employees.toLocaleString()} />}
        {company.website && (
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Website</div>
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 text-sm"
            >
              {company.website.replace(/^https?:\/\//, '')}
            </a>
          </div>
        )}
      </div>

      {/* STAR Score placeholder */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">STAR Score Breakdown</h2>
        {company.star_score ? (
          <div className="flex items-center gap-4 mb-4">
            <div className="text-3xl font-bold text-white">{company.star_score}</div>
            <div className="text-sm text-gray-400">/ 100</div>
          </div>
        ) : null}
        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 text-center">
          <p className="text-gray-400 text-sm">
            Score computation pending — connect scoring engine
          </p>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
      <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">{label}</div>
      <div className="text-white font-medium">{value}</div>
    </div>
  );
}
