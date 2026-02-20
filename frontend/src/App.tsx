import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import DashboardPage from './pages/DashboardPage';
import CompaniesPage from './pages/CompaniesPage';
import CompanyDetailPage from './pages/CompanyDetailPage';
import VCLensPage from './pages/VCLensPage';
import BriefsPage from './pages/BriefsPage';
import WatchlistPage from './pages/WatchlistPage';
import SignalsPage from './pages/SignalsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* All pages use AppLayout (sidebar + main content) */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/companies" element={<CompaniesPage />} />
          <Route path="/companies/:id" element={<CompanyDetailPage />} />
          <Route path="/vc-lens" element={<VCLensPage />} />
          <Route path="/briefs" element={<BriefsPage />} />
          <Route path="/watchlist" element={<WatchlistPage />} />
          <Route path="/signals" element={<SignalsPage />} />
        </Route>

        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
