import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { TransactionFeed } from '@/components/transaction-feed';
import { 
  usePresaleMetrics, 
  useTransactions, 
  useParticipants,
  useSystemHealth,
  useAdminAlerts 
} from '@/hooks/use-presale-data';
import { 
  Shield, 
  Activity, 
  Users, 
  AlertTriangle,
  Play,
  Pause,
  Download,
  RefreshCw,
  Database,
  Server,
  Zap,
  ArrowLeft,
  Settings,
  Bell
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from '@/components/ui/use-toast';

export default function Admin() {
  const { metrics } = usePresaleMetrics();
  const { transactions } = useTransactions();
  const { participants } = useParticipants();
  const { systemHealth } = useSystemHealth();
  const { alerts } = useAdminAlerts();
  const [isPresalePaused, setIsPresalePaused] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handlePauseResume = () => {
    setIsPresalePaused(!isPresalePaused);
    toast({
      title: isPresalePaused ? "Presale Resumed" : "Presale Paused",
      description: isPresalePaused 
        ? "The presale has been resumed and is now accepting contributions" 
        : "The presale has been paused. No new contributions will be accepted",
    });
  };

  const handleExportData = async () => {
    setIsExporting(true);
    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsExporting(false);
    toast({
      title: "Export Complete",
      description: "Data has been exported successfully",
    });
  };

  const getHealthStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
      case 'connected':
      case 'active':
        return 'text-green-400 bg-green-500/20 border-green-500/30';
      case 'syncing':
      case 'slow':
        return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'error':
      case 'disconnected':
      case 'inactive':
        return 'text-red-400 bg-red-500/20 border-red-500/30';
      default:
        return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const whaleParticipants = participants?.filter(p => p.isWhale) || [];
  const unresolvedAlerts = alerts?.filter(a => !a.resolved) || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* Header */}
      <header className="border-b border-gray-700/50 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link to="/">
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-lg bg-gradient-to-r from-red-500 to-orange-500">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Admin Control Panel</h1>
                  <p className="text-sm text-gray-400">System monitoring and controls</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {unresolvedAlerts.length > 0 && (
                <Badge variant="secondary" className="bg-red-500/20 text-red-400 border-red-500/30 animate-pulse">
                  <Bell className="w-3 h-3 mr-1" />
                  {unresolvedAlerts.length} alerts
                </Badge>
              )}
              
              <Badge 
                variant="secondary" 
                className={isPresalePaused 
                  ? "bg-red-500/20 text-red-400 border-red-500/30" 
                  : "bg-green-500/20 text-green-400 border-green-500/30"
                }
              >
                {isPresalePaused ? 'Paused' : 'Active'}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* System Health */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-300 flex items-center space-x-2">
                <Activity className="w-4 h-4 text-blue-400" />
                <span>Blockchain Sync</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <Badge 
                  variant="secondary" 
                  className={getHealthStatusColor(systemHealth?.blockchainSync || 'unknown')}
                >
                  {systemHealth?.blockchainSync || 'Unknown'}
                </Badge>
                <Button variant="ghost" size="sm">
                  <RefreshCw className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-300 flex items-center space-x-2">
                <Database className="w-4 h-4 text-green-400" />
                <span>Database</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <Badge 
                  variant="secondary" 
                  className={getHealthStatusColor(systemHealth?.databaseStatus || 'unknown')}
                >
                  {systemHealth?.databaseStatus || 'Unknown'}
                </Badge>
                <Button variant="ghost" size="sm">
                  <Server className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-300 flex items-center space-x-2">
                <Zap className="w-4 h-4 text-purple-400" />
                <span>Cache Status</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <Badge 
                  variant="secondary" 
                  className={getHealthStatusColor(systemHealth?.cacheStatus || 'unknown')}
                >
                  {systemHealth?.cacheStatus || 'Unknown'}
                </Badge>
                <Button variant="ghost" size="sm">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Control Panel */}
        <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-white">Presale Controls</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <Button
                onClick={handlePauseResume}
                className={`${
                  isPresalePaused 
                    ? 'bg-green-500 hover:bg-green-600' 
                    : 'bg-red-500 hover:bg-red-600'
                }`}
              >
                {isPresalePaused ? (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Resume Presale
                  </>
                ) : (
                  <>
                    <Pause className="w-4 h-4 mr-2" />
                    Pause Presale
                  </>
                )}
              </Button>
              
              <Button
                variant="outline"
                onClick={handleExportData}
                disabled={isExporting}
                className="border-gray-600 text-gray-300 hover:bg-gray-800"
              >
                {isExporting ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Exporting...
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 mr-2" />
                    Export Data
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-blue-500/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-300">Total Participants</p>
                  <p className="text-2xl font-bold text-white">{metrics?.participantCount || 0}</p>
                </div>
                <Users className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-500/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-300">Whale Participants</p>
                  <p className="text-2xl font-bold text-white">{whaleParticipants.length}</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-500/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-300">Active Alerts</p>
                  <p className="text-2xl font-bold text-white">{unresolvedAlerts.length}</p>
                </div>
                <Bell className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500/20 to-red-500/20 border-orange-500/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-300">Success Rate</p>
                  <p className="text-2xl font-bold text-white">99.2%</p>
                </div>
                <Activity className="w-8 h-8 text-orange-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alerts Section */}
        {alerts && alerts.length > 0 && (
          <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-white flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                <span>System Alerts</span>
                <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                  {unresolvedAlerts.length} unresolved
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {alerts.slice(0, 5).map((alert) => (
                  <div 
                    key={alert.id}
                    className={`p-3 rounded-lg border ${
                      alert.resolved 
                        ? 'bg-gray-800/30 border-gray-600' 
                        : alert.type === 'error' 
                        ? 'bg-red-500/10 border-red-500/30'
                        : alert.type === 'warning'
                        ? 'bg-yellow-500/10 border-yellow-500/30'
                        : 'bg-blue-500/10 border-blue-500/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <AlertTriangle className={`w-4 h-4 ${
                          alert.type === 'error' ? 'text-red-400' :
                          alert.type === 'warning' ? 'text-yellow-400' : 'text-blue-400'
                        }`} />
                        <span className={alert.resolved ? 'text-gray-400' : 'text-white'}>
                          {alert.message}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-400">
                          {new Date(alert.timestamp).toLocaleTimeString()}
                        </span>
                        {alert.resolved && (
                          <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/30">
                            Resolved
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Whale Tracking */}
        {whaleParticipants.length > 0 && (
          <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-white flex items-center space-x-2">
                <Users className="w-5 h-5 text-orange-400" />
                <span>Whale Participants</span>
                <Badge variant="secondary" className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                  {whaleParticipants.length} whales
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {whaleParticipants.slice(0, 5).map((participant, index) => (
                  <div key={participant.address} className="flex items-center justify-between p-3 rounded-lg bg-gray-800/30">
                    <div className="flex items-center space-x-3">
                      <Badge variant="secondary" className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                        #{index + 1}
                      </Badge>
                      <span className="text-white font-mono">
                        {participant.address.slice(0, 10)}...{participant.address.slice(-8)}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-semibold">
                        ${participant.totalContribution.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-400">
                        {participant.allocation.toLocaleString()} tokens
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Live Transactions */}
        <TransactionFeed transactions={transactions} showAll={true} />
      </main>
    </div>
  );
}