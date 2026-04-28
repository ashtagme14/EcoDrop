import { useState, useEffect } from 'react';
import { NetworkQuality } from '../types';

export function useDeviceStatus() {
  const [isLowBattery, setIsLowBattery] = useState(false);
  const [networkQuality, setNetworkQuality] = useState<NetworkQuality>(NetworkQuality.GOOD);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    // Battery tracking
    if ('getBattery' in navigator) {
      (navigator as any).getBattery().then((battery: any) => {
        const updateBattery = () => {
          setIsLowBattery(battery.level < 0.2);
        };
        battery.addEventListener('levelchange', updateBattery);
        updateBattery();
      });
    }

    // Network tracking
    const updateNetwork = () => {
      setIsOffline(!navigator.onLine);
      const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
      if (connection) {
        if (connection.saveData) {
          setNetworkQuality(NetworkQuality.BAD);
        } else if (connection.effectiveType === '4g') {
          setNetworkQuality(NetworkQuality.GOOD);
        } else {
          setNetworkQuality(NetworkQuality.BAD);
        }
      }
    };

    window.addEventListener('online', updateNetwork);
    window.addEventListener('offline', updateNetwork);
    updateNetwork();

    return () => {
      window.removeEventListener('online', updateNetwork);
      window.removeEventListener('offline', updateNetwork);
    };
  }, []);

  return { isLowBattery, networkQuality, isOffline };
}
