import React, { useState } from 'react';

const FlaggedTransactionsTable = ({ data }) => {
  const [sortField, setSortField] = useState('date');
  const [sortDirection, setSortDirection] = useState('desc');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedData = [...data].sort((a, b) => {
    let aVal = a[sortField];
    let bVal = b[sortField];

    if (sortField === 'amount') {
      aVal = parseFloat(aVal);
      bVal = parseFloat(bVal);
    } else if (sortField === 'date') {
      aVal = new Date(aVal);
      bVal = new Date(bVal);
    }

    if (sortDirection === 'asc') {
      return aVal > bVal ? 1 : -1;
    } else {
      return aVal < bVal ? 1 : -1;
    }
  });

  const getStatusBadge = (status) => {
    const statusClass = status.toLowerCase().includes('high') ? 'status-high' :
                       status.toLowerCase().includes('medium') ? 'status-medium' : 'status-low';
    return <span className={`status-badge ${statusClass}`}>{status}</span>;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="card">
      <h3 className="text-xl font-bold mb-4">Flagged Transactions</h3>
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th 
                className="cursor-pointer hover:bg-gray-50"
                onClick={() => handleSort('id')}
              >
                Transaction ID
                {sortField === 'id' && (sortDirection === 'asc' ? ' ↑' : ' ↓')}
              </th>
              <th 
                className="cursor-pointer hover:bg-gray-50"
                onClick={() => handleSort('account')}
              >
                Account
                {sortField === 'account' && (sortDirection === 'asc' ? ' ↑' : ' ↓')}
              </th>
              <th 
                className="cursor-pointer hover:bg-gray-50"
                onClick={() => handleSort('amount')}
              >
                Amount
                {sortField === 'amount' && (sortDirection === 'asc' ? ' ↑' : ' ↓')}
              </th>
              <th 
                className="cursor-pointer hover:bg-gray-50"
                onClick={() => handleSort('type')}
              >
                Type
                {sortField === 'type' && (sortDirection === 'asc' ? ' ↑' : ' ↓')}
              </th>
              <th 
                className="cursor-pointer hover:bg-gray-50"
                onClick={() => handleSort('status')}
              >
                Risk Status
                {sortField === 'status' && (sortDirection === 'asc' ? ' ↑' : ' ↓')}
              </th>
              <th 
                className="cursor-pointer hover:bg-gray-50"
                onClick={() => handleSort('date')}
              >
                Date
                {sortField === 'date' && (sortDirection === 'asc' ? ' ↑' : ' ↓')}
              </th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((transaction) => (
              <tr key={transaction.id}>
                <td className="font-mono text-sm">{transaction.id}</td>
                <td className="font-mono text-sm">{transaction.account}</td>
                <td className="font-semibold">{formatCurrency(transaction.amount)}</td>
                <td>{transaction.type}</td>
                <td>{getStatusBadge(transaction.status)}</td>
                <td>{formatDate(transaction.date)}</td>
                <td className="text-sm text-gray-600 max-w-xs truncate">
                  {transaction.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 text-sm text-gray-600">
        Showing {data.length} flagged transactions
      </div>
    </div>
  );
};

export default FlaggedTransactionsTable;
