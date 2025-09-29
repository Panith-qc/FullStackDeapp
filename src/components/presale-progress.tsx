import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Clock, Target, TrendingUp } from 'lucide-react';
import { PresaleMetrics } from '@/lib/types';

interface PresaleProgressProps {
  metrics: PresaleMetrics;
}

export function PresaleProgress({ metrics }: PresaleProgressProps) {
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const [animatedRaised, setAnimatedRaised] = useState(0);
  
  const progressPercentage = (metrics.totalRaised / metrics.targetAmount) * 100;
  
  useEffect(() => {
    // Animate progress bar
    const progressTimer = setTimeout(() => {
      setAnimatedProgress(progressPercentage);
    }, 300);
    
    // Animate counter
    const duration = 2000;
    const steps = 60;
    const increment = metrics.totalRaised / steps;
    let current = 0;
    
    const counterInterval = setInterval(() => {
      current += increment;
      if (current >= metrics.totalRaised) {
        setAnimatedRaised(metrics.totalRaised);
        clearInterval(counterInterval);
      } else {
        setAnimatedRaised(current);
      }
    }, duration / steps);
    
    return () => {
      clearTimeout(progressTimer);
      clearInterval(counterInterval);
    };
  }, [metrics.totalRaised, progressPercentage]);
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };
  
  const formatTimeRemaining = (ms: number) => {
    const days = Math.floor(ms / (1000 * 60 * 60 * 24));
    const hours = Math.floor((ms % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  return (
    <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700/50 backdrop-blur-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold text-white flex items-center space-x-2">
            <Target className="w-5 h-5 text-blue-400" />
            <span>Presale Progress</span>
          </CardTitle>
          <Badge 
            variant="secondary" 
            className="bg-blue-500/20 text-blue-400 border-blue-500/30 animate-pulse"
          >
            Live
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Main Progress */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-white">
              {formatCurrency(animatedRaised)}
            </span>
            <span className="text-lg text-gray-400">
              / {formatCurrency(metrics.targetAmount)}
            </span>
          </div>
          
          <Progress 
            value={animatedProgress} 
            className="h-3 bg-gray-800"
          />
          
          <div className="flex justify-between text-sm">
            <span className="text-blue-400 font-semibold">
              {progressPercentage.toFixed(1)}% Complete
            </span>
            <span className="text-gray-400">
              {formatCurrency(metrics.targetAmount - metrics.totalRaised)} remaining
            </span>
          </div>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
            <div className="flex items-center space-x-2 mb-2">
              <Clock className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-gray-400">Time Remaining</span>
            </div>
            <div className="text-xl font-bold text-white">
              {formatTimeRemaining(metrics.timeRemaining)}
            </div>
          </div>
          
          <div className="p-4 rounded-lg bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-4 h-4 text-green-400" />
              <span className="text-sm text-gray-400">Current Price</span>
            </div>
            <div className="text-xl font-bold text-white">
              ${metrics.currentPrice.toFixed(3)}
            </div>
          </div>
        </div>
        
        {/* Next Price Tier */}
        {metrics.nextPriceIncrease > metrics.totalRaised && (
          <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
            <div className="flex items-center justify-between">
              <span className="text-sm text-yellow-400">Next price increase at:</span>
              <span className="font-semibold text-white">
                {formatCurrency(metrics.nextPriceIncrease)}
              </span>
            </div>
            <div className="mt-1">
              <Progress 
                value={((metrics.totalRaised / metrics.nextPriceIncrease) * 100)} 
                className="h-1 bg-gray-800"
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}