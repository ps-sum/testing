import React from 'react';

const SummaryCards = ({ data }) => {
  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const formatCurrency = (num) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num);
  };

  const formatPercent = (num) => {
    return `${num.toFixed(2)}%`;
  };

  return (
    <div className="grid grid-3">
      <div className="card">
        <div className="text-center">
          <h3 className="text-lg text-gray-600 mb-2">Total Transactions</h3>
          <div className="text-3xl font-bold text-blue-600 mb-1">
            {formatNumber(data.totalTransactions)}
          </div>
          <p className="text-sm text-gray-600">Last 30 days</p>
        </div>
      </div>

      <div className="card">
        <div className="text-center">
          <h3 className="text-lg text-gray-600 mb-2">Total Fraud Cases</h3>
          <div className="text-3xl font-bold text-red-600 mb-1">
            {formatNumber(data.totalFraud)}
          </div>
          <p className="text-sm text-gray-600">Flagged transactions</p>
        </div>
      </div>

      <div className="card">
        <div className="text-center">
          <h3 className="text-lg text-gray-600 mb-2">Risk Percentage</h3>
          <div className="text-3xl font-bold text-orange-600 mb-1">
            {formatPercent(data.riskPercent)}
          </div>
          <p className="text-sm text-gray-600">Fraud rate</p>
        </div>
      </div>

      <div className="card">
        <div className="text-center">
          <h3 className="text-lg text-gray-600 mb-2">Total Amount</h3>
          <div className="text-3xl font-bold text-green-600 mb-1">
            {formatCurrency(data.totalAmount)}
          </div>
          <p className="text-sm text-gray-600">Transaction volume</p>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;
