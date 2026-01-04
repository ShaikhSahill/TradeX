import type { ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import InvestorDashboard from './pages/investor/Dashboard';
import ProTraders from './pages/investor/ProTraders';
import Marketwatch from './pages/investor/Marketwatch';
import InvestorTradebook from './pages/investor/Tradebook';
import TraderDashboard from './pages/trader/Dashboard';
import Tradebook from './pages/trader/Tradebook';
import { useAuthStore } from './store/authStore';
import { Toaster } from 'react-hot-toast';

const ProtectedRoute = ({ children }: { children: ReactNode, role: 'investor' | 'trader' }) => {
  const { token } = useAuthStore();

  if (!token) return <Navigate to="/login" />;
  // In a real app, we would validate the token/user here or rely on the store being hydrated

  return children;
};

function App() {
  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Investor Routes */}
        <Route path="/dashboard/follower" element={<ProtectedRoute role="investor"><InvestorDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/follower/pro-traders" element={<ProtectedRoute role="investor"><ProTraders /></ProtectedRoute>} />
        <Route path="/dashboard/follower/marketwatch" element={<ProtectedRoute role="investor"><Marketwatch /></ProtectedRoute>} />
        <Route path="/dashboard/follower/tradebook" element={<ProtectedRoute role="investor"><InvestorTradebook /></ProtectedRoute>} />

        {/* Trader Routes */}
        <Route path="/dashboard/trader" element={<ProtectedRoute role="trader"><TraderDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/trader/tradebook" element={<ProtectedRoute role="trader"><Tradebook /></ProtectedRoute>} />

        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
