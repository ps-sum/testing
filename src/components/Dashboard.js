import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import SummaryCards from './SummaryCards';
import FraudTrendsChart from './FraudTrendsChart';
import FraudDistributionChart from './FraudDistributionChart';
import FlaggedTransactionsTable from './FlaggedTransactionsTable';

const Dashboard = ({ user, onLogout }) => {
  const [summaryData, setSummaryData] = useState(null);
  const [fraudTrends, setFraudTrends] = useState([]);
  const [fraudDistribution, setFraudDistribution] = useState([]);
  const [flaggedTransactions, setFlaggedTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [summary, trends, distribution, transactions] = await Promise.all([
        api.getSummaryData(),
        api.getFraudTrends(),
        api.getFraudDistribution(),
        api.getFlaggedTransactions()
      ]);

      setSummaryData(summary);
      setFraudTrends(trends);
      setFraudDistribution(distribution);
      setFlaggedTransactions(transactions);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await api.logout();
    onLogout();
  };

  if (loading) {
    return (
      <div className="container">
        <div className="text-center mt-20">
          <div className="text-2xl font-bold text-gray-600">Loading Dashboard...</div>
          <div className="mt-4 text-gray-500">Please wait while we fetch your data</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Fraud Detection Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Welcome back, {user.name} • {user.role}
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-600">
            Last login: {new Date(user.lastLogin).toLocaleString()}
          </div>
          <button 
            onClick={handleLogout}
            className="btn btn-secondary"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      {summaryData && <SummaryCards data={summaryData} />}

      {/* Charts Section */}
      <div className="grid grid-2 mb-8">
        <FraudTrendsChart data={fraudTrends} />
        <FraudDistributionChart data={fraudDistribution} />
      </div>

      {/* Flagged Transactions Table */}
      <FlaggedTransactionsTable data={flaggedTransactions} />
    </div>
  );
};

export default Dashboard;
