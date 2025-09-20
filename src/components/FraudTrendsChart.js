import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const FraudTrendsChart = ({ data }) => {
  return (
    <div className="card">
      <h3 className="text-xl font-bold mb-4">Fraud Trends Over Time</h3>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip 
              formatter={(value, name) => [
                value, 
                name === 'fraud' ? 'Fraud Cases' : 'Total Transactions'
              ]}
            />
            <Legend />
            <Bar 
              yAxisId="left"
              dataKey="fraud" 
              fill="#dc2626" 
              name="Fraud Cases"
              radius={[4, 4, 0, 0]}
            />
            <Bar 
              yAxisId="right"
              dataKey="transactions" 
              fill="#3b82f6" 
              name="Total Transactions"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default FraudTrendsChart;
