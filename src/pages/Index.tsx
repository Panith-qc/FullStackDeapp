import { useState, useEffect } from 'react';
import { WalletConnect } from '@/components/wallet-connect';
import { PresaleProgress } from '@/components/presale-progress';
import { MetricsCards } from '@/components/metrics-cards';
import { TransactionFeed } from '@/components/transaction-feed';
import { FundingChart } from '@/components/charts/funding-chart';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  usePresaleMetrics, 
  useTransactions, 
  useChartData 
} from '@/hooks/use-presale-data';
import { 
  Rocket, 
  Shield, 
  Zap, 
  Users, 
  Calendar,
  ExternalLink,
  Settings,
  BarChart3
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Index() {
  const { metrics, loading: metricsLoading } = usePresaleMetrics();
  const { transactions, loading: transactionsLoading } = useTransactions();
  const { chartData, loading: chartLoading } = useChartData();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (metricsLoading || transactionsLoading || chartLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto"></div>
          <p className="text-white text-lg">Loading presale data...</p>
        </div>
      </div>
    );
  }

  if (!metrics) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-red-400 text-lg">Failed to load presale data</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* Header */}
      <header className="border-b border-gray-700/50 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500">
                  <Rocket className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">TokenSale Analytics</h1>
                  <p className="text-sm text-gray-400">Real-time presale dashboard</p>
                </div>
              </div>
              
              <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/30 animate-pulse">
                Live
              </Badge>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right text-sm text-gray-400">
                <div>{currentTime.toLocaleDateString()}</div>
                <div>{currentTime.toLocaleTimeString()}</div>
              </div>
              
              <Link to="/admin">
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                  <Settings className="w-4 h-4 mr-2" />
                  Admin
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Wallet Connection */}
        <WalletConnect />
        
        {/* Key Metrics */}
        <MetricsCards metrics={metrics} />
        
        {/* Progress Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <PresaleProgress metrics={metrics} />
          
          {/* Quick Stats */}
          <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-white flex items-center space-x-2">
                <BarChart3 className="w-5 h-5 text-purple-400" />
                <span>Quick Stats</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <div className="flex items-center space-x-2 mb-1">
                    <Users className="w-4 h-4 text-blue-400" />
                    <span className="text-sm text-gray-400">Avg. Contribution</span>
                  </div>
                  <div className="text-lg font-bold text-white">
                    ${(metrics.totalRaised / metrics.participantCount).toLocaleString()}
                  </div>
                </div>
                
                <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
                  <div className="flex items-center space-x-2 mb-1">
                    <Calendar className="w-4 h-4 text-purple-400" />
                    <span className="text-sm text-gray-400">Days Active</span>
                  </div>
                  <div className="text-lg font-bold text-white">
                    {Math.floor((Date.now() - new Date('2024-01-01').getTime()) / (1000 * 60 * 60 * 24))}
                  </div>
                </div>
              </div>
              
              <Separator className="bg-gray-700" />
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Success Rate</span>
                  <span className="text-sm font-semibold text-green-400">99.2%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Network Fee</span>
                  <span className="text-sm font-semibold text-white">~$12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Contract Verified</span>
                  <div className="flex items-center space-x-1">
                    <Shield className="w-3 h-3 text-green-400" />
                    <span className="text-sm font-semibold text-green-400">Yes</span>
                  </div>
                </div>
              </div>
              
              <Button 
                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
                onClick={() => window.open('https://etherscan.io/address/0x742d35Cc6634C0532925a3b8D0C5e0C8f8c8E8E8', '_blank')}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                View Contract
              </Button>
            </CardContent>
          </Card>
        </div>
        
        {/* Charts and Transactions */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2">
            <FundingChart data={chartData} />
          </div>
          <div>
            <TransactionFeed transactions={transactions} />
          </div>
        </div>
        
        {/* Features Section */}
        <Card className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-white text-center">
              Why Choose Our Token Presale?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center space-y-3">
                <div className="p-3 rounded-full bg-blue-500/20 w-fit mx-auto">
                  <Shield className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="font-semibold text-white">Secure & Audited</h3>
                <p className="text-sm text-gray-400">
                  Smart contract audited by leading security firms with multi-sig protection
                </p>
              </div>
              
              <div className="text-center space-y-3">
                <div className="p-3 rounded-full bg-purple-500/20 w-fit mx-auto">
                  <Zap className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="font-semibold text-white">Instant Allocation</h3>
                <p className="text-sm text-gray-400">
                  Receive your token allocation immediately with transparent vesting schedule
                </p>
              </div>
              
              <div className="text-center space-y-3">
                <div className="p-3 rounded-full bg-green-500/20 w-fit mx-auto">
                  <Users className="w-6 h-6 text-green-400" />
                </div>
                <h3 className="font-semibold text-white">Community Driven</h3>
                <p className="text-sm text-gray-400">
                  Join thousands of investors building the future of decentralized finance
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
      
      {/* Footer */}
      <footer className="border-t border-gray-700/50 bg-gray-900/50 backdrop-blur-sm mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-gray-400">
            <p>&copy; 2024 TokenSale Analytics. Built with ❤️ for the Web3 community.</p>
            <div className="flex items-center justify-center space-x-4 mt-4">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                Terms of Service
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                Privacy Policy
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                Documentation
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}