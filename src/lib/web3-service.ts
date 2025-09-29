import { WalletState } from './types';

// Mock Web3 service for MVP demonstration
export class Web3Service {
  private static instance: Web3Service;
  private walletState: WalletState = {
    isConnected: false,
    address: null,
    balance: 0,
    chainId: null,
  };
  
  private listeners: ((state: WalletState) => void)[] = [];
  
  static getInstance(): Web3Service {
    if (!Web3Service.instance) {
      Web3Service.instance = new Web3Service();
    }
    return Web3Service.instance;
  }
  
  async connectWallet(): Promise<WalletState> {
    // Simulate wallet connection delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock successful connection
    this.walletState = {
      isConnected: true,
      address: '0x742d35Cc6634C0532925a3b8D0C5e0C8f8c8E8E8',
      balance: Math.random() * 10 + 0.5, // 0.5-10.5 ETH
      chainId: 1, // Ethereum mainnet
    };
    
    this.notifyListeners();
    return { ...this.walletState };
  }
  
  async disconnectWallet(): Promise<void> {
    this.walletState = {
      isConnected: false,
      address: null,
      balance: 0,
      chainId: null,
    };
    
    this.notifyListeners();
  }
  
  getWalletState(): WalletState {
    return { ...this.walletState };
  }
  
  onWalletStateChange(callback: (state: WalletState) => void): () => void {
    this.listeners.push(callback);
    
    // Return unsubscribe function
    return () => {
      const index = this.listeners.indexOf(callback);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }
  
  private notifyListeners(): void {
    this.listeners.forEach(callback => callback({ ...this.walletState }));
  }
  
  async switchChain(chainId: number): Promise<boolean> {
    // Simulate chain switching
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (this.walletState.isConnected) {
      this.walletState.chainId = chainId;
      this.notifyListeners();
      return true;
    }
    
    return false;
  }
  
  formatAddress(address: string): string {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }
  
  formatBalance(balance: number): string {
    return balance.toFixed(4);
  }
}

export const web3Service = Web3Service.getInstance();