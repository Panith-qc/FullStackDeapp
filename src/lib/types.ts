export interface PresaleMetrics {
  totalRaised: number;
  targetAmount: number;
  participantCount: number;
  timeRemaining: number;
  currentPrice: number;
  nextPriceIncrease: number;
}

export interface Transaction {
  id: string;
  hash: string;
  from: string;
  amount: number;
  timestamp: number;
  blockNumber: number;
  type: 'purchase' | 'allocation' | 'vesting';
  status: 'confirmed' | 'pending' | 'failed';
}

export interface Participant {
  address: string;
  totalContribution: number;
  allocation: number;
  vestingSchedule: VestingSchedule[];
  joinedAt: number;
  isWhale: boolean;
}

export interface VestingSchedule {
  unlockDate: number;
  amount: number;
  claimed: boolean;
}

export interface ChartDataPoint {
  timestamp: number;
  value: number;
  participants?: number;
}

export interface SystemHealth {
  blockchainSync: 'healthy' | 'syncing' | 'error';
  databaseStatus: 'connected' | 'disconnected' | 'slow';
  cacheStatus: 'active' | 'inactive' | 'error';
  lastUpdate: number;
}

export interface AdminAlert {
  id: string;
  type: 'warning' | 'error' | 'info';
  message: string;
  timestamp: number;
  resolved: boolean;
}

export interface WalletState {
  isConnected: boolean;
  address: string | null;
  balance: number;
  chainId: number | null;
}