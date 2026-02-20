import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchCompanies } from '../api/companies';
import type { Company } from '../types/api';

const SECTOR_COLORS: Record<string, string> = {
  'Climate Tech': 'bg-emerald-500/20 text-emerald-400',
  'Applied AI': 'bg-blue-500/20 text-blue-400',
  'Defense Tech': 'bg-orange-500/20 text-orange-400',
};

const SECTORS = ['All', 'Climate Tech', 'Applied AI', 'Defense Tech'];

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [sectorFilter, setSectorFilter] = useState('All');

  useEffect(() => {
    fetchCompanies()
      .then(setCompanies)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = companies.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchesSector = sectorFilter === 'All' || c.sector === sectorFilter;
    return matchesSearch && matchesSector;
  });

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-2">Companies</h1>
      <p className="text-gray-400 mb-6">Browse and filter companies in the pipeline</p>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Search companies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 max-w-sm bg-gray-900 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
        />
        <select
          value={sectorFilter}
          onChange={(e) => setSectorFilter(e.target.value)}
          className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
        >
          {SECTORS.map((s) => (
            <option key={s} value={s}>
              {s === 'All' ? 'All Sectors' : s}
            </option>
          ))}
        </select>
      </div>

      {/* Error state */}
      {error && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 text-center">
          <p className="text-red-400 mb-2">Failed to load companies</p>
          <p className="text-sm text-gray-400">{error}</p>
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center gap-4 px-6 py-4 border-b border-gray-800 last:border-b-0">
              <div className="h-5 w-40 bg-gray-800 rounded animate-pulse" />
              <div className="h-5 w-24 bg-gray-800 rounded animate-pulse" />
              <div className="h-5 w-20 bg-gray-800 rounded animate-pulse" />
              <div className="h-5 w-28 bg-gray-800 rounded animate-pulse" />
            </div>
          ))}
        </div>
      )}

      {/* Table */}
      {!loading && !error && (
        <>
          {filtered.length === 0 ? (
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-12 text-center">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-lg font-semibold text-white mb-2">No companies found</h3>
              <p className="text-gray-400 text-sm">
                {search || sectorFilter !== 'All'
                  ? 'Try adjusting your search or filter criteria.'
                  : 'No companies in the pipeline yet.'}
              </p>
            </div>
          ) : (
            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                      Company
                    </th>
                    <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                      Sector
                    </th>
                    <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                      Stage
                    </th>
                    <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                      Country
                    </th>
                    <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-6 py-3">
                      STAR Score
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((company) => (
                    <tr
                      key={company.id}
                      className="border-b border-gray-800 last:border-b-0 hover:bg-gray-800/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <Link
                          to={`/companies/${company.id}`}
                          className="text-white font-medium hover:text-blue-400 transition-colors"
                        >
                          {company.name}
                        </Link>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                            SECTOR_COLORS[company.sector] ?? 'bg-gray-700 text-gray-300'
                          }`}
                        >
                          {company.sector}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-300">{company.stage}</td>
                      <td className="px-6 py-4 text-sm text-gray-300">{company.country}</td>
                      <td className="px-6 py-4 text-sm text-gray-300 text-right font-mono">
                        {company.star_score ?? '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="text-xs text-gray-600 mt-3">
            Showing {filtered.length} of {companies.length} companies
          </p>
        </>
      )}
    </div>
  );
}
