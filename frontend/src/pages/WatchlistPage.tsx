import { Link } from 'react-router-dom';

export default function WatchlistPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-2">Watchlist</h1>
      <p className="text-gray-400 mb-8">Track companies you're monitoring for investment opportunities</p>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-12 text-center">
        <div className="text-4xl mb-4">⭐</div>
        <h3 className="text-lg font-semibold text-white mb-2">Your Watchlist</h3>
        <p className="text-gray-400 max-w-md mx-auto mb-6">
          Add companies to your watchlist from the Companies page to track
          signal changes and score updates in one place.
        </p>
        <Link to="/companies" className="text-blue-400 hover:text-blue-300 text-sm">
          ← Browse Companies
        </Link>
      </div>
    </div>
  );
}
