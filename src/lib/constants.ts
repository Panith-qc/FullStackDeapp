export const PRESALE_CONFIG = {
  CONTRACT_ADDRESS: '0x742d35Cc6634C0532925a3b8D0C5e0C8f8c8E8E8',
  TARGET_AMOUNT: 10000000, // 10M USD
  START_DATE: new Date('2024-01-01').getTime(),
  END_DATE: new Date('2024-03-01').getTime(),
  MIN_CONTRIBUTION: 100, // USD
  MAX_CONTRIBUTION: 100000, // USD
  INITIAL_PRICE: 0.05, // USD per token
  PRICE_INCREMENTS: [
    { threshold: 2000000, price: 0.06 },
    { threshold: 5000000, price: 0.07 },
    { threshold: 8000000, price: 0.08 },
  ],
};

export const SUPPORTED_CHAINS = {
  ETHEREUM: {
    id: 1,
    name: 'Ethereum',
    rpcUrl: 'https://eth.llamarpc.com',
    blockExplorer: 'https://etherscan.io',
  },
  POLYGON: {
    id: 137,
    name: 'Polygon',
    rpcUrl: 'https://polygon.llamarpc.com',
    blockExplorer: 'https://polygonscan.com',
  },
  ARBITRUM: {
    id: 42161,
    name: 'Arbitrum',
    rpcUrl: 'https://arb1.arbitrum.io/rpc',
    blockExplorer: 'https://arbiscan.io',
  },
  BASE: {
    id: 8453,
    name: 'Base',
    rpcUrl: 'https://mainnet.base.org',
    blockExplorer: 'https://basescan.org',
  },
};

export const REFRESH_INTERVALS = {
  METRICS: 5000, // 5 seconds
  TRANSACTIONS: 3000, // 3 seconds
  CHARTS: 10000, // 10 seconds
  SYSTEM_HEALTH: 15000, // 15 seconds
};

export const CHART_COLORS = {
  primary: '#3b82f6',
  secondary: '#8b5cf6',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  gradient: ['#3b82f6', '#8b5cf6'],
};

export const WALLET_CONNECT_PROJECT_ID = 'your-project-id-here';

export const ANIMATION_DURATION = {
  fast: 200,
  normal: 300,
  slow: 500,
};