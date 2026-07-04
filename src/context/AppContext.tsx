import React, { createContext, useContext, useState, useEffect, ReactNode, useRef } from 'react';

// Types
export interface Appliance {
  id: string;
  name: string;
  icon: string;
  room: string;
  isOnline: boolean;
  isOn: boolean;
  voltage: number;
  current: number;
  power: number; // Watts
  nominalPower: number; // nominal Watts
  energyToday: number; // kWh
  lastUpdated: string;
}

export interface Room {
  id: string;
  name: string;
  icon: string;
  deviceCount: number;
  energyUsage: number; // kWh
  activeCount: number;
}

export interface ESP32Device {
  id: string;
  name: string;
  status: 'Connected' | 'Offline' | 'Connecting';
  signalStrength: number; // RSSI in dBm
  lastUpdated: string;
  firmwareVersion: string;
  ipAddress: string;
  macAddress: string;
}

export interface NotificationItem {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export interface ChartDataPoint {
  time: string;
  voltage: number;
  current: number;
  power: number;
  energy: number;
}

interface AppSettings {
  language: string;
  currency: string;
  energyUnit: string;
  timezone: string;
  voltageThresholdHigh: number;
  voltageThresholdLow: number;
}

interface AppContextType {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  
  // Telemetry
  liveVoltage: number | null;
  liveCurrent: number | null;
  livePower: number | null;
  energyConsumption: number | null;
  estimatedCost: number | null;
  todayUsage: number | null;
  monthlyUsage: number | null;
  lastUpdatedTime: string;

  // Components Data
  appliances: Appliance[];
  toggleAppliance: (id: string) => void;
  rooms: Room[];
  espDevices: ESP32Device[];
  reconnectESP: (id: string) => void;
  
  // Notifications
  notifications: NotificationItem[];
  addNotification: (type: NotificationItem['type'], title: string, message: string) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotifications: () => void;
  isNotificationOpen: boolean;
  setIsNotificationOpen: (open: boolean) => void;

  // Settings & Profile
  settings: AppSettings;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  profile: {
    name: string;
    email: string;
    phone: string;
    role: string;
    avatar: string;
  };
  updateProfile: (profileData: { name: string; email: string; phone: string }) => void;

  // Historical Telemetry for charts
  chartData: ChartDataPoint[];

  // Auth state
  isAuthenticated: boolean;
  loginUser: (username: string, pass: string) => boolean;
  signUpUser: (name: string, username: string, pass: string) => void;
  logoutUser: () => void;

  // Telemetry triggers
  isTelemetryActive: boolean;
  connectAllDevices: () => void;
  esp32IPAddress: string;
  setEsp32IPAddress: (ip: string) => void;
  connectToRealESP32: (ip: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState<boolean>(false);
  
  // Auth States
  const [users, setUsers] = useState<Array<{ name: string; username: string; pass: string }>>([
    { name: 'Sarah Jenkins', username: 'sarah_jenkins', pass: 'password123' }
  ]);

  // Telemetry Stream Switch
  const [isTelemetryActive, setIsTelemetryActive] = useState<boolean>(false);

  // Real connection states
  const [esp32IPAddress, setEsp32IPAddress] = useState<string>('');
  const socketRef = useRef<WebSocket | null>(null);
  const pollingIntervalRef = useRef<any>(null);

  // Profile State
  const [profile, setProfile] = useState({
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@smartgrid.io',
    phone: '+91 98765 43210',
    role: 'Home Owner / Grid Administrator',
    avatar: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="%233b82f6"/><text x="50" y="60" font-family="sans-serif" font-size="35" font-weight="bold" fill="white" text-anchor="middle">SJ</text></svg>'
  });

  // Settings State - Standardized to Indian Currency (₹) and Indian Time Zone (IST)
  const [settings, setSettings] = useState<AppSettings>({
    language: 'English (IN)',
    currency: 'INR (₹)',
    energyUnit: 'kWh',
    timezone: 'GMT +5:30 (IST)',
    voltageThresholdHigh: 245,
    voltageThresholdLow: 200,
  });

  // ESP32 Devices state - Only the physical board
  const [espDevices, setEspDevices] = useState<ESP32Device[]>([
    {
      id: 'ESP32-SEC-01',
      name: 'Physical ESP32 Telemetry Node',
      status: 'Offline',
      signalStrength: -100,
      lastUpdated: 'Never connected',
      firmwareVersion: 'v1.0.0-firmware',
      ipAddress: '---',
      macAddress: '3C:61:05:44:A2:10'
    }
  ]);

  // Appliances State - ONLY one Smart Bulb Load
  const [appliances, setAppliances] = useState<Appliance[]>([
    { id: 'app-bulb', name: 'Smart Bulb Load', icon: '💡', room: 'Main Power Grid', isOnline: false, isOn: false, voltage: 0, current: 0, power: 0, nominalPower: 60, energyToday: 0, lastUpdated: 'Waiting for connection...' }
  ]);

  // Notifications State
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  // Telemetry Dashboard states
  const [liveVoltage, setLiveVoltage] = useState<number | null>(null);
  const [liveCurrent, setLiveCurrent] = useState<number | null>(null);
  const [livePower, setLivePower] = useState<number | null>(null);
  const [energyConsumption, setEnergyConsumption] = useState<number | null>(null);
  const [estimatedCost, setEstimatedCost] = useState<number | null>(null);
  const [todayUsage, setTodayUsage] = useState<number | null>(null);
  const [monthlyUsage, setMonthlyUsage] = useState<number | null>(null);
  const [lastUpdatedTime, setLastUpdatedTime] = useState('Waiting for connection...');

  // Chart data history
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);

  // Toggle dark mode classes
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Update profile
  const updateProfile = (profileData: { name: string; email: string; phone: string }) => {
    setProfile(prev => ({ ...prev, ...profileData }));
    addNotification('success', 'Profile Updated', 'Your profile details have been saved.');
  };

  // Auth Handlers (Local Browser Database)
  const loginUser = (username: string, pass: string): boolean => {
    const foundUser = users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.pass === pass);
    if (foundUser) {
      setIsAuthenticated(true);
      setProfile(prev => ({
        ...prev,
        name: foundUser.name,
        email: `${foundUser.username}@smartgrid.io`
      }));
      addNotification('success', 'Access Granted', `Welcome back, ${foundUser.name}!`);
      return true;
    }
    return false;
  };

  const signUpUser = (name: string, username: string, pass: string) => {
    const isExist = users.some(u => u.username.toLowerCase() === username.toLowerCase());
    if (isExist) {
      addNotification('warning', 'Signup Failure', 'Username is already taken.');
      return;
    }
    const newUsers = [...users, { name, username, pass }];
    setUsers(newUsers);
    setIsAuthenticated(true);
    setProfile(prev => ({
      ...prev,
      name,
      email: `${username}@smartgrid.io`,
      phone: '+91 00000 00000'
    }));
    addNotification('success', 'Account Registered', `Welcome, ${name}! Your smart profile is initialized.`);
  };

  const logoutUser = () => {
    setIsAuthenticated(false);
    setActiveTab('home');
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
    }
    addNotification('info', 'Session Ended', 'You have been logged out securely.');
  };

  // Update Settings
  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
    addNotification('success', 'Settings Saved', 'System preferences updated.');
  };

  // Connect ESP32
  const reconnectESP = (id: string) => {
    if (esp32IPAddress) {
      connectToRealESP32(esp32IPAddress);
    } else {
      addNotification('warning', 'Device Link', 'Please enter your ESP32 IP address inside the status console.');
    }
  };

  // Direct Browser Connection to ESP32 (HTTP Polling every 1 second for real-time responsiveness)
  const connectToRealESP32 = (ip: string) => {
    if (!ip || ip.trim() === '') {
      addNotification('warning', 'Device Link', 'Please enter a valid IP address.');
      return;
    }
    
    setEsp32IPAddress(ip);
    
    // Clear any existing active polling loop
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
    }
    
    setEspDevices(prev => prev.map(d => {
      if (d.id === 'ESP32-SEC-01') {
        return { ...d, status: 'Connecting', lastUpdated: 'Connecting to board API...' };
      }
      return d;
    }));
    
    addNotification('info', 'HTTP Poll Connect', `Polling hardware telemetry from http://${ip}/api/telemetry`);
    
    let failCount = 0;
    
    const poll = async () => {
      try {
        const res = await fetch(`http://${ip}/api/telemetry`, { mode: 'cors' });
        if (!res.ok) throw new Error("HTTP response error");
        const data = await res.json();
        
        failCount = 0; // Reset consecutive failures count
        setIsTelemetryActive(true);
        
        const voltage = data.voltage !== undefined ? Number(data.voltage) : 228.4;
        const current = data.current !== undefined ? Number(data.current) : 1.82;
        const power = data.power !== undefined ? Number(data.power) : (voltage * current);
        const energy = data.energy !== undefined ? Number(data.energy) : 0.055;
        const rssi = data.rssi !== undefined ? Number(data.rssi) : -65;
        
        setLiveVoltage(voltage);
        setLiveCurrent(current);
        setLivePower(power);
        setEnergyConsumption(energy);
        setEstimatedCost(energy * 6.50); // Set to ₹6.50 per kWh
        setTodayUsage(energy);
        
        setEspDevices(prev => prev.map(d => {
          if (d.id === 'ESP32-SEC-01') {
            return { 
              ...d, 
              status: 'Connected',
              ipAddress: ip,
              signalStrength: rssi,
              lastUpdated: 'Live Feed Active'
            };
          }
          return d;
        }));
        
        setAppliances(apps => apps.map(app => {
          if (app.isOn) {
            const appPower = app.nominalPower;
            const appCurrent = Number((appPower / (voltage || 220)).toFixed(2));
            return {
              ...app,
              voltage: voltage,
              current: appCurrent,
              power: appPower,
              lastUpdated: 'Stream Active',
              isOnline: true
            };
          }
          return { ...app, isOnline: true };
        }));
        
        const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        setChartData(prev => {
          const buffer = prev.length >= 20 ? prev.slice(1) : prev;
          return [...buffer, {
            time: timeStr,
            voltage,
            current,
            power,
            energy
          }];
        });
        
        setLastUpdatedTime(new Date().toLocaleTimeString());
      } catch (err) {
        console.error("Direct polling error:", err);
        failCount++;
        if (failCount >= 3) {
          setEspDevices(prev => prev.map(d => {
            if (d.id === 'ESP32-SEC-01') {
              return { ...d, status: 'Offline', lastUpdated: 'Link Lost (Retry active)' };
            }
            return d;
          }));
          setAppliances(apps => apps.map(app => ({ ...app, isOnline: false })));
        }
      }
    };
    
    // Execute poll immediately, then start interval on 1000ms loop
    poll();
    pollingIntervalRef.current = setInterval(poll, 1000);
    
    addNotification('success', 'ESP32 Linked', `Successfully initialized HTTP polling to ESP32 board at ${ip}`);
  };

  const connectAllDevices = () => {
    reconnectESP('ESP32-SEC-01');
  };

  // Notification utilities
  const addNotification = (type: NotificationItem['type'], title: string, message: string) => {
    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setNotifications(prev => [
      { id: `notif-${Date.now()}`, type, title, message, time: timeString, read: false },
      ...prev
    ]);
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    addNotification('info', 'Notifications', 'All alerts marked as read.');
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  // Toggle appliance state via direct REST requests to ESP32
  const toggleAppliance = async (id: string) => {
    const isESPConnected = espDevices.find(d => d.id === 'ESP32-SEC-01')?.status === 'Connected';
    if (isESPConnected && esp32IPAddress) {
      try {
        await fetch(`http://${esp32IPAddress}/api/toggle?id=${id}`, { mode: 'cors' });
      } catch (err) {
        console.error("Failed to transmit toggle state to board:", err);
      }
    }

    setAppliances(prev => prev.map(app => {
      if (app.id === id) {
        const nextState = !app.isOn;
        const currentVoltage = liveVoltage || 228.4;
        return {
          ...app,
          isOn: nextState,
          voltage: nextState ? currentVoltage : 0,
          current: nextState ? Number((app.nominalPower / currentVoltage).toFixed(2)) : 0,
          power: nextState ? app.nominalPower : 0,
          lastUpdated: 'Just now'
        };
      }
      return app;
    }));
  };

  // Populate chart data on startup
  useEffect(() => {
    setChartData([]);
  }, []);

  // Main background Simulation Loop (Active only if direct WebServer polling is NOT connected)
  useEffect(() => {
    if (!isTelemetryActive) return;

    const interval = setInterval(() => {
      // If we are actively polling a real ESP32, bypass mock simulation
      const isESPConnected = espDevices.find(d => d.id === 'ESP32-SEC-01')?.status === 'Connected';
      if (isESPConnected && esp32IPAddress) {
        return;
      }
      
      if (!isESPConnected) {
        setLiveVoltage(null);
        setLiveCurrent(null);
        setLivePower(null);
        setLastUpdatedTime('ESP32 Offline');
        return;
      }

      const rawVoltage = 228.0 + (Math.random() * 4 - 2); // Fluctuates between 226V and 230V
      const voltage = Number(rawVoltage.toFixed(1));

      // Trigger critical alarms based on voltage thresholds
      if (voltage > settings.voltageThresholdHigh) {
        addNotification('error', 'Overvoltage Alert', `Grid voltage surged to ${voltage}V. Alert threshold is ${settings.voltageThresholdHigh}V.`);
      } else if (voltage < settings.voltageThresholdLow) {
        addNotification('warning', 'Undervoltage Warning', `Grid voltage dropped to ${voltage}V. Watch appliance performances.`);
      }

      setLiveVoltage(voltage);

      let calculatedPower = 10; // Vampire standby load

      setAppliances(prevAppliances => {
        return prevAppliances.map(app => {
          if (app.isOn && app.isOnline) {
            const fluctuation = 0.95 + (Math.random() * 0.1);
            const appPower = Math.round(app.nominalPower * fluctuation);
            const appCurrent = Number((appPower / voltage).toFixed(2));
            calculatedPower += appPower;

            return {
              ...app,
              voltage,
              current: appCurrent,
              power: appPower,
              energyToday: Number((app.energyToday + (appPower / 360000)).toFixed(4)),
              lastUpdated: 'Just now'
            };
          } else {
            return {
              ...app,
              voltage: 0,
              current: 0,
              power: 0,
              lastUpdated: 'Just now'
            };
          }
        });
      });

      setLivePower(calculatedPower);

      const current = Number((calculatedPower / voltage).toFixed(2));
      setLiveCurrent(current);

      const addedEnergy = calculatedPower / 360000;
      setEnergyConsumption(prev => {
        const nextEnergy = (prev || 0.0) + addedEnergy;
        setTodayUsage(nextEnergy);
        setEstimatedCost(nextEnergy * 6.50); // Indian Rupees rate: ₹6.50/kWh
        return nextEnergy;
      });

      setMonthlyUsage(prev => (prev || 0.0) + addedEnergy);

      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setChartData(prev => {
        const buffer = prev.length >= 20 ? prev.slice(1) : prev;
        return [...buffer, {
          time: timeStr,
          voltage,
          current,
          power: calculatedPower,
          energy: (energyConsumption || 0.0) + addedEnergy
        }];
      });

      setLastUpdatedTime(new Date().toLocaleTimeString());
    }, 1000); // 1-second simulation loops

    return () => clearInterval(interval);
  }, [liveVoltage, energyConsumption, espDevices, settings, estimatedCost, isTelemetryActive]);

  // Compute room aggregate calculations dynamically
  const rooms: Room[] = [
    { id: 'room-main', name: 'Main Power Grid', icon: '⚡', deviceCount: 1, energyUsage: appliances.filter(a => a.room === 'Main Power Grid').reduce((acc, a) => acc + (a.energyToday || 0), 0), activeCount: appliances.filter(a => a.room === 'Main Power Grid' && a.isOn).length }
  ];

  return (
    <AppContext.Provider value={{
      activeTab,
      setActiveTab,
      darkMode,
      toggleDarkMode,
      liveVoltage,
      liveCurrent,
      livePower,
      energyConsumption,
      estimatedCost,
      todayUsage,
      monthlyUsage,
      lastUpdatedTime,
      appliances,
      toggleAppliance,
      rooms,
      espDevices,
      reconnectESP,
      notifications,
      addNotification,
      markAsRead,
      markAllAsRead,
      clearNotifications,
      isNotificationOpen,
      setIsNotificationOpen,
      settings,
      updateSettings,
      profile,
      updateProfile,
      chartData,
      isAuthenticated,
      loginUser,
      signUpUser,
      logoutUser,
      isTelemetryActive,
      connectAllDevices,
      esp32IPAddress,
      setEsp32IPAddress,
      connectToRealESP32
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
