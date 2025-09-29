import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Wallet, ChevronDown, Copy, ExternalLink, Power } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toast } from '@/components/ui/use-toast';
import { web3Service } from '@/lib/web3-service';
import { WalletState } from '@/lib/types';
import { SUPPORTED_CHAINS } from '@/lib/constants';

export function WalletConnect() {
  const [walletState, setWalletState] = useState<WalletState>(web3Service.getWalletState());
  const [isConnecting, setIsConnecting] = useState(false);

  useEffect(() => {
    const unsubscribe = web3Service.onWalletStateChange(setWalletState);
    return unsubscribe;
  }, []);

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      await web3Service.connectWallet();
      toast({
        title: "Wallet Connected",
        description: "Successfully connected to your wallet",
      });
    } catch (error) {
      toast({
        title: "Connection Failed",
        description: "Failed to connect wallet. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = async () => {
    await web3Service.disconnectWallet();
    toast({
      title: "Wallet Disconnected",
      description: "Your wallet has been disconnected",
    });
  };

  const copyAddress = () => {
    if (walletState.address) {
      navigator.clipboard.writeText(walletState.address);
      toast({
        title: "Address Copied",
        description: "Wallet address copied to clipboard",
      });
    }
  };

  const getChainName = (chainId: number | null) => {
    if (!chainId) return 'Unknown';
    const chain = Object.values(SUPPORTED_CHAINS).find(c => c.id === chainId);
    return chain?.name || 'Unknown';
  };

  if (!walletState.isConnected) {
    return (
      <Card className="p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-blue-500/20">
              <Wallet className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Connect Wallet</h3>
              <p className="text-sm text-gray-400">Connect to participate in presale</p>
            </div>
          </div>
          <Button 
            onClick={handleConnect} 
            disabled={isConnecting}
            className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
          >
            {isConnecting ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Connecting...</span>
              </div>
            ) : (
              'Connect Wallet'
            )}
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-4 bg-gradient-to-r from-green-500/10 to-blue-500/10 border-green-500/20">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-green-500/20">
            <Wallet className="w-5 h-5 text-green-400" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-semibold text-white">
                {web3Service.formatAddress(walletState.address!)}
              </h3>
              <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/30">
                {getChainName(walletState.chainId)}
              </Badge>
            </div>
            <p className="text-sm text-gray-400">
              {web3Service.formatBalance(walletState.balance)} ETH
            </p>
          </div>
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
              <ChevronDown className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48 bg-gray-900 border-gray-700">
            <DropdownMenuItem onClick={copyAddress} className="text-gray-300 hover:bg-gray-800">
              <Copy className="w-4 h-4 mr-2" />
              Copy Address
            </DropdownMenuItem>
            <DropdownMenuItem className="text-gray-300 hover:bg-gray-800">
              <ExternalLink className="w-4 h-4 mr-2" />
              View on Explorer
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-gray-700" />
            <DropdownMenuItem onClick={handleDisconnect} className="text-red-400 hover:bg-gray-800">
              <Power className="w-4 h-4 mr-2" />
              Disconnect
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </Card>
  );
}