import { Link } from 'react-router-dom';

export default function BriefsPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-2">AI Investment Briefs</h1>
      <p className="text-gray-400 mb-8">AI-generated analyst-quality briefs for every company in your pipeline</p>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-12 text-center">
        <div className="text-4xl mb-4">📋</div>
        <h3 className="text-lg font-semibold text-white mb-2">Investment Brief Generation</h3>
        <p className="text-gray-400 max-w-md mx-auto mb-6">
          Select a company to generate a comprehensive investment brief covering
          thesis fit, risk factors, and key signals.
        </p>
        <Link to="/companies" className="text-blue-400 hover:text-blue-300 text-sm">
          ← Browse Companies
        </Link>
      </div>
    </div>
  );
}
