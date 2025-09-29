import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, DollarSign, Clock, TrendingUp, Activity, Zap } from 'lucide-react';
import { PresaleMetrics } from '@/lib/types';
import { useEffect, useState } from 'react';

interface MetricsCardsProps {
  metrics: PresaleMetrics;
}

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  formatter?: (value: number) => string;
}

function AnimatedCounter({ value, duration = 2000, formatter }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);
  
  useEffect(() => {
    let startTime: number;
    let animationFrame: number;
    
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setDisplayValue(value * easeOutQuart);
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };
    
    animationFrame = requestAnimationFrame(animate);
    
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [value, duration]);
  
  return <span>{formatter ? formatter(displayValue) : Math.floor(displayValue)}</span>;
}

export function MetricsCards({ metrics }: MetricsCardsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };
  
  const formatCompact = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };
  
  const calculateVelocity = () => {
    // Mock calculation for funding velocity (per hour)
    return Math.floor(metrics.totalRaised / 24 / 30); // Rough estimate
  };
  
  const cards = [
    {
      title: 'Total Raised',
      value: metrics.totalRaised,
      formatter: formatCurrency,
      icon: DollarSign,
      color: 'from-green-500/20 to-emerald-500/20',
      borderColor: 'border-green-500/30',
      iconColor: 'text-green-400',
      badge: '+12.5%',
      badgeColor: 'bg-green-500/20 text-green-400',
    },
    {
      title: 'Participants',
      value: metrics.participantCount,
      formatter: (val: number) => Math.floor(val).toLocaleString(),
      icon: Users,
      color: 'from-blue-500/20 to-cyan-500/20',
      borderColor: 'border-blue-500/30',
      iconColor: 'text-blue-400',
      badge: '+8.3%',
      badgeColor: 'bg-blue-500/20 text-blue-400',
    },
    {
      title: 'Current Price',
      value: metrics.currentPrice,
      formatter: (val: number) => `$${val.toFixed(3)}`,
      icon: TrendingUp,
      color: 'from-purple-500/20 to-pink-500/20',
      borderColor: 'border-purple-500/30',
      iconColor: 'text-purple-400',
      badge: 'Tier 3',
      badgeColor: 'bg-purple-500/20 text-purple-400',
    },
    {
      title: 'Funding Velocity',
      value: calculateVelocity(),
      formatter: (val: number) => `${formatCompact(val)}/hr`,
      icon: Activity,
      color: 'from-orange-500/20 to-red-500/20',
      borderColor: 'border-orange-500/30',
      iconColor: 'text-orange-400',
      badge: 'Live',
      badgeColor: 'bg-orange-500/20 text-orange-400 animate-pulse',
    },
  ];
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => (
        <Card 
          key={card.title}
          className={`bg-gradient-to-br ${card.color} ${card.borderColor} border backdrop-blur-sm hover:scale-105 transition-all duration-300`}
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300">
              {card.title}
            </CardTitle>
            <div className="flex items-center space-x-2">
              <card.icon className={`h-4 w-4 ${card.iconColor}`} />
              <Badge 
                variant="secondary" 
                className={`${card.badgeColor} border-0 text-xs`}
              >
                {card.badge}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white mb-1">
              <AnimatedCounter 
                value={card.value} 
                formatter={card.formatter}
                duration={1500 + index * 200}
              />
            </div>
            <div className="flex items-center space-x-1">
              <Zap className="h-3 w-3 text-yellow-400" />
              <p className="text-xs text-gray-400">
                Real-time data
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}