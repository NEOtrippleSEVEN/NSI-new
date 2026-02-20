import { Link } from 'react-router-dom';

export default function VCLensPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-2">VC Lens</h1>
      <p className="text-gray-400 mb-8">Configure your investment thesis to personalize company rankings</p>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-12 text-center">
        <div className="text-4xl mb-4">🔭</div>
        <h3 className="text-lg font-semibold text-white mb-2">VC Lens Configuration</h3>
        <p className="text-gray-400 max-w-md mx-auto mb-6">
          Define your sector focus, preferred stage, geography, and thesis keywords
          to see personalized company rankings.
        </p>
        <Link to="/dashboard" className="text-blue-400 hover:text-blue-300 text-sm">
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
