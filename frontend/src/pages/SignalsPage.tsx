import { Link } from 'react-router-dom';

export default function SignalsPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-2">Signals</h1>
      <p className="text-gray-400 mb-8">Real-time signals across hiring, leadership, financial, and product activity</p>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-12 text-center">
        <div className="text-4xl mb-4">📡</div>
        <h3 className="text-lg font-semibold text-white mb-2">Signal Feed</h3>
        <p className="text-gray-400 max-w-md mx-auto mb-6">
          Signals are collected automatically from multiple data sources.
          Enable signal collection in backend settings to start tracking.
        </p>
        <Link to="/dashboard" className="text-blue-400 hover:text-blue-300 text-sm">
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
