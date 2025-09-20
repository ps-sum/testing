// Mock data for the bank analyst dashboard
export const mockSummaryData = {
  totalTransactions: 125430,
  totalFraud: 1247,
  riskPercent: 0.99,
  totalAmount: 45678900
};

export const mockFraudTrends = [
  { month: 'Jan', fraud: 45, transactions: 12000 },
  { month: 'Feb', fraud: 52, transactions: 13500 },
  { month: 'Mar', fraud: 38, transactions: 11800 },
  { month: 'Apr', fraud: 67, transactions: 15200 },
  { month: 'May', fraud: 89, transactions: 16800 },
  { month: 'Jun', fraud: 95, transactions: 17200 },
  { month: 'Jul', fraud: 78, transactions: 15600 },
  { month: 'Aug', fraud: 112, transactions: 18900 },
  { month: 'Sep', fraud: 98, transactions: 16400 },
  { month: 'Oct', fraud: 134, transactions: 20100 },
  { month: 'Nov', fraud: 156, transactions: 22300 },
  { month: 'Dec', fraud: 143, transactions: 20800 }
];

export const mockFraudDistribution = [
  { name: 'Credit Card', value: 45, count: 561 },
  { name: 'Wire Transfer', value: 25, count: 312 },
  { name: 'ACH Transfer', value: 15, count: 187 },
  { name: 'Check Fraud', value: 10, count: 125 },
  { name: 'Mobile Payment', value: 5, count: 62 }
];

export const mockFlaggedTransactions = [
  {
    id: 'TXN001',
    account: '****1234',
    amount: 2500.00,
    type: 'Wire Transfer',
    status: 'High Risk',
    date: '2024-01-15',
    description: 'Unusual large transfer to new recipient',
    riskScore: 95
  },
  {
    id: 'TXN002',
    account: '****5678',
    amount: 150.00,
    type: 'Credit Card',
    status: 'Medium Risk',
    date: '2024-01-15',
    description: 'Multiple small transactions in short time',
    riskScore: 72
  },
  {
    id: 'TXN003',
    account: '****9012',
    amount: 5000.00,
    type: 'ACH Transfer',
    status: 'High Risk',
    date: '2024-01-14',
    description: 'Transfer to high-risk country',
    riskScore: 88
  },
  {
    id: 'TXN004',
    account: '****3456',
    amount: 75.00,
    type: 'Mobile Payment',
    status: 'Low Risk',
    date: '2024-01-14',
    description: 'Unusual time of day for transaction',
    riskScore: 45
  },
  {
    id: 'TXN005',
    account: '****7890',
    amount: 12000.00,
    type: 'Wire Transfer',
    status: 'High Risk',
    date: '2024-01-13',
    description: 'Large transfer to new account',
    riskScore: 92
  },
  {
    id: 'TXN006',
    account: '****2345',
    amount: 200.00,
    type: 'Credit Card',
    status: 'Medium Risk',
    date: '2024-01-13',
    description: 'Transaction from unusual location',
    riskScore: 68
  },
  {
    id: 'TXN007',
    account: '****6789',
    amount: 850.00,
    type: 'ACH Transfer',
    status: 'Medium Risk',
    date: '2024-01-12',
    description: 'Recurring pattern detected',
    riskScore: 74
  },
  {
    id: 'TXN008',
    account: '****0123',
    amount: 300.00,
    type: 'Check',
    status: 'Low Risk',
    date: '2024-01-12',
    description: 'Minor deviation from normal pattern',
    riskScore: 38
  }
];

export const mockUser = {
  username: 'analyst@bank.com',
  name: 'Sarah Johnson',
  role: 'Senior Fraud Analyst',
  lastLogin: '2024-01-15 09:30:00'
};
