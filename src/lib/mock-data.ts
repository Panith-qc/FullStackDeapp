import { PresaleMetrics, Transaction, Participant, ChartDataPoint, SystemHealth, AdminAlert } from './types';
import { PRESALE_CONFIG } from './constants';

// Generate realistic mock data
export const generateMockMetrics = (): PresaleMetrics => {
  const now = Date.now();
  const progress = Math.min((now - PRESALE_CONFIG.START_DATE) / (PRESALE_CONFIG.END_DATE - PRESALE_CONFIG.START_DATE), 1);
  const totalRaised = Math.floor(PRESALE_CONFIG.TARGET_AMOUNT * progress * 0.7); // 70% of time-based progress
  
  return {
    totalRaised,
    targetAmount: PRESALE_CONFIG.TARGET_AMOUNT,
    participantCount: Math.floor(totalRaised / 2500), // Average contribution of $2500
    timeRemaining: Math.max(PRESALE_CONFIG.END_DATE - now, 0),
    currentPrice: getCurrentPrice(totalRaised),
    nextPriceIncrease: getNextPriceThreshold(totalRaised),
  };
};

const getCurrentPrice = (totalRaised: number): number => {
  const increments = PRESALE_CONFIG.PRICE_INCREMENTS;
  for (let i = increments.length - 1; i >= 0; i--) {
    if (totalRaised >= increments[i].threshold) {
      return increments[i].price;
    }
  }
  return PRESALE_CONFIG.INITIAL_PRICE;
};

const getNextPriceThreshold = (totalRaised: number): number => {
  const increments = PRESALE_CONFIG.PRICE_INCREMENTS;
  for (const increment of increments) {
    if (totalRaised < increment.threshold) {
      return increment.threshold;
    }
  }
  return PRESALE_CONFIG.TARGET_AMOUNT;
};

export const generateMockTransactions = (count: number = 50): Transaction[] => {
  const transactions: Transaction[] = [];
  const now = Date.now();
  
  for (let i = 0; i < count; i++) {
    const timestamp = now - (i * 120000) - Math.random() * 300000; // Random times in last few hours
    transactions.push({
      id: `tx_${i}`,
      hash: `0x${Math.random().toString(16).substr(2, 64)}`,
      from: `0x${Math.random().toString(16).substr(2, 40)}`,
      amount: Math.floor(Math.random() * 50000) + 100,
      timestamp,
      blockNumber: 18500000 + Math.floor(Math.random() * 1000),
      type: Math.random() > 0.8 ? 'allocation' : 'purchase',
      status: Math.random() > 0.95 ? 'pending' : 'confirmed',
    });
  }
  
  return transactions.sort((a, b) => b.timestamp - a.timestamp);
};

export const generateMockParticipants = (count: number = 100): Participant[] => {
  const participants: Participant[] = [];
  
  for (let i = 0; i < count; i++) {
    const totalContribution = Math.floor(Math.random() * 95000) + 500;
    const allocation = totalContribution / getCurrentPrice(totalContribution);
    const isWhale = totalContribution > 50000;
    
    participants.push({
      address: `0x${Math.random().toString(16).substr(2, 40)}`,
      totalContribution,
      allocation,
      vestingSchedule: generateVestingSchedule(allocation),
      joinedAt: Date.now() - Math.random() * 2592000000, // Random time in last 30 days
      isWhale,
    });
  }
  
  return participants.sort((a, b) => b.totalContribution - a.totalContribution);
};

const generateVestingSchedule = (totalAllocation: number) => {
  const schedules = [];
  const vestingPeriods = 4; // Quarterly vesting
  const amountPerPeriod = totalAllocation / vestingPeriods;
  
  for (let i = 0; i < vestingPeriods; i++) {
    schedules.push({
      unlockDate: Date.now() + (i + 1) * 7776000000, // Every 3 months
      amount: amountPerPeriod,
      claimed: i === 0 && Math.random() > 0.5, // First period might be claimed
    });
  }
  
  return schedules;
};

export const generateChartData = (days: number = 30): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  
  let cumulativeValue = 0;
  let participants = 0;
  
  for (let i = days; i >= 0; i--) {
    const timestamp = now - (i * dayMs);
    const dailyIncrease = Math.random() * 200000 + 50000; // $50k-$250k per day
    const newParticipants = Math.floor(Math.random() * 20) + 5;
    
    cumulativeValue += dailyIncrease;
    participants += newParticipants;
    
    data.push({
      timestamp,
      value: cumulativeValue,
      participants,
    });
  }
  
  return data;
};

export const getMockSystemHealth = (): SystemHealth => ({
  blockchainSync: Math.random() > 0.9 ? 'syncing' : 'healthy',
  databaseStatus: Math.random() > 0.95 ? 'slow' : 'connected',
  cacheStatus: Math.random() > 0.98 ? 'inactive' : 'active',
  lastUpdate: Date.now(),
});

export const generateMockAlerts = (): AdminAlert[] => [
  {
    id: 'alert_1',
    type: 'warning',
    message: 'Large transaction detected: $75,000 contribution',
    timestamp: Date.now() - 300000,
    resolved: false,
  },
  {
    id: 'alert_2',
    type: 'info',
    message: 'Price tier threshold reached: $5M milestone',
    timestamp: Date.now() - 900000,
    resolved: true,
  },
  {
    id: 'alert_3',
    type: 'error',
    message: 'RPC endpoint experiencing high latency',
    timestamp: Date.now() - 1800000,
    resolved: false,
  },
];

// Real-time data simulation
export class MockDataService {
  private static instance: MockDataService;
  private metrics: PresaleMetrics;
  private transactions: Transaction[];
  private participants: Participant[];
  private chartData: ChartDataPoint[];
  private systemHealth: SystemHealth;
  private alerts: AdminAlert[];
  
  private constructor() {
    this.metrics = generateMockMetrics();
    this.transactions = generateMockTransactions();
    this.participants = generateMockParticipants();
    this.chartData = generateChartData();
    this.systemHealth = getMockSystemHealth();
    this.alerts = generateMockAlerts();
    
    // Simulate real-time updates
    this.startRealTimeUpdates();
  }
  
  static getInstance(): MockDataService {
    if (!MockDataService.instance) {
      MockDataService.instance = new MockDataService();
    }
    return MockDataService.instance;
  }
  
  private startRealTimeUpdates() {
    // Update metrics every 5 seconds
    setInterval(() => {
      this.metrics = generateMockMetrics();
    }, 5000);
    
    // Add new transaction every 10-30 seconds
    setInterval(() => {
      if (Math.random() > 0.7) {
        const newTx: Transaction = {
          id: `tx_${Date.now()}`,
          hash: `0x${Math.random().toString(16).substr(2, 64)}`,
          from: `0x${Math.random().toString(16).substr(2, 40)}`,
          amount: Math.floor(Math.random() * 25000) + 100,
          timestamp: Date.now(),
          blockNumber: 18500000 + Math.floor(Math.random() * 1000),
          type: 'purchase',
          status: 'confirmed',
        };
        this.transactions.unshift(newTx);
        this.transactions = this.transactions.slice(0, 100); // Keep only latest 100
      }
    }, Math.random() * 20000 + 10000);
  }
  
  getMetrics(): PresaleMetrics {
    return { ...this.metrics };
  }
  
  getTransactions(): Transaction[] {
    return [...this.transactions];
  }
  
  getParticipants(): Participant[] {
    return [...this.participants];
  }
  
  getChartData(): ChartDataPoint[] {
    return [...this.chartData];
  }
  
  getSystemHealth(): SystemHealth {
    return { ...this.systemHealth };
  }
  
  getAlerts(): AdminAlert[] {
    return [...this.alerts];
  }
}