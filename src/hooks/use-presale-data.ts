import { useState, useEffect } from 'react';
import { PresaleMetrics, Transaction, Participant, ChartDataPoint, SystemHealth, AdminAlert } from '@/lib/types';
import { MockDataService } from '@/lib/mock-data';
import { REFRESH_INTERVALS } from '@/lib/constants';

const mockDataService = MockDataService.getInstance();

export const usePresaleMetrics = () => {
  const [metrics, setMetrics] = useState<PresaleMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchMetrics = () => {
      try {
        const data = mockDataService.getMetrics();
        setMetrics(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch presale metrics');
      } finally {
        setLoading(false);
      }
    };
    
    fetchMetrics();
    const interval = setInterval(fetchMetrics, REFRESH_INTERVALS.METRICS);
    
    return () => clearInterval(interval);
  }, []);
  
  return { metrics, loading, error };
};

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchTransactions = () => {
      try {
        const data = mockDataService.getTransactions();
        setTransactions(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch transactions');
      } finally {
        setLoading(false);
      }
    };
    
    fetchTransactions();
    const interval = setInterval(fetchTransactions, REFRESH_INTERVALS.TRANSACTIONS);
    
    return () => clearInterval(interval);
  }, []);
  
  return { transactions, loading, error };
};

export const useParticipants = () => {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchParticipants = () => {
      try {
        const data = mockDataService.getParticipants();
        setParticipants(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch participants');
      } finally {
        setLoading(false);
      }
    };
    
    fetchParticipants();
    const interval = setInterval(fetchParticipants, REFRESH_INTERVALS.METRICS);
    
    return () => clearInterval(interval);
  }, []);
  
  return { participants, loading, error };
};

export const useChartData = () => {
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchChartData = () => {
      try {
        const data = mockDataService.getChartData();
        setChartData(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch chart data');
      } finally {
        setLoading(false);
      }
    };
    
    fetchChartData();
    const interval = setInterval(fetchChartData, REFRESH_INTERVALS.CHARTS);
    
    return () => clearInterval(interval);
  }, []);
  
  return { chartData, loading, error };
};

export const useSystemHealth = () => {
  const [systemHealth, setSystemHealth] = useState<SystemHealth | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchSystemHealth = () => {
      try {
        const data = mockDataService.getSystemHealth();
        setSystemHealth(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch system health');
      } finally {
        setLoading(false);
      }
    };
    
    fetchSystemHealth();
    const interval = setInterval(fetchSystemHealth, REFRESH_INTERVALS.SYSTEM_HEALTH);
    
    return () => clearInterval(interval);
  }, []);
  
  return { systemHealth, loading, error };
};

export const useAdminAlerts = () => {
  const [alerts, setAlerts] = useState<AdminAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchAlerts = () => {
      try {
        const data = mockDataService.getAlerts();
        setAlerts(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch alerts');
      } finally {
        setLoading(false);
      }
    };
    
    fetchAlerts();
    const interval = setInterval(fetchAlerts, REFRESH_INTERVALS.METRICS);
    
    return () => clearInterval(interval);
  }, []);
  
  return { alerts, loading, error };
};