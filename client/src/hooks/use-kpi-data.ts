import { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';

// Mock data generator in case backend is missing (Mockup Mode)
const generateMockData = () => {
  return {
    gross_profit: 90 + Math.floor(Math.random() * 20),
    expense_ratio: 100 + Math.floor(Math.random() * 10),
    roi: 120 + Math.floor(Math.random() * 20),
    net_profit: 80 + Math.floor(Math.random() * 10),
    gpm_percent: 35 + Math.floor(Math.random() * 15),
    expense_percent: 25 + Math.floor(Math.random() * 10),
    roi_percent: 15 + Math.floor(Math.random() * 10),
    net_percent: 8 + Math.floor(Math.random() * 5),
    indicator_gpm: 40 + Math.floor(Math.random() * 10),
    indicator_expense: 15 + Math.floor(Math.random() * 10),
    indicator_roi: 10 + Math.floor(Math.random() * 10),
    process_optimization: 75 + Math.floor(Math.random() * 10),
    revenue_growth: {
      labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin"],
      series1: Array.from({ length: 6 }, () => 300 + Math.floor(Math.random() * 150)),
      series2: Array.from({ length: 6 }, () => 200 + Math.floor(Math.random() * 150))
    }
  };
};

export type KpiData = ReturnType<typeof generateMockData>;

export function useKpiData() {
  const [data, setData] = useState<KpiData | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Try to connect to real backend
    const socket: Socket = io('http://127.0.0.1:5000', {
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 3,
      timeout: 2000
    });

    socket.on('connect', () => {
      console.log('Connected to Flask backend');
      setIsConnected(true);
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from Flask backend');
      setIsConnected(false);
    });

    socket.on('kpi_update', (newData: KpiData) => {
      setData(newData);
    });

    // Fallback: If not connected after a short delay, start mock mode
    // In this Mockup environment, we assume backend might not be running
    const mockInterval = setInterval(() => {
      if (!socket.connected) {
        // console.log('Using mock data (Backend unavailable)');
        setData(generateMockData());
      }
    }, 5000);

    // Initial mock data
    setData(generateMockData());

    return () => {
      socket.disconnect();
      clearInterval(mockInterval);
    };
  }, []);

  return { data, isConnected };
}
