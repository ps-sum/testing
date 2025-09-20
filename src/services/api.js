// API service for bank analyst dashboard
import { 
  mockSummaryData, 
  mockFraudTrends, 
  mockFraudDistribution, 
  mockFlaggedTransactions,
  mockUser 
} from '../data/mockData';

// Import real data
import realData from '../data/dashboard_data.json';

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  // Authentication
  async login(username, password) {
    await delay(1000); // Simulate network delay
    
    if (username === 'analyst@bank.com' && password === 'password123') {
      return {
        success: true,
        user: mockUser,
        token: 'mock-jwt-token-' + Date.now()
      };
    }
    
    return {
      success: false,
      error: 'Invalid credentials'
    };
  },

  // Dashboard data - using real data from financial fraud dataset
  async getSummaryData() {
    await delay(500);
    return realData.summary;
  },

  async getFraudTrends() {
    await delay(500);
    return realData.fraudTrends;
  },

  async getFraudDistribution() {
    await delay(500);
    return realData.fraudDistribution;
  },

  async getFlaggedTransactions() {
    await delay(500);
    return realData.flaggedTransactions;
  },

  // User management
  async getCurrentUser() {
    await delay(200);
    return mockUser;
  },

  async logout() {
    await delay(200);
    return { success: true };
  }
};
