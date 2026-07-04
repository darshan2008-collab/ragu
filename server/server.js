const express = require('express');
const cors = require('cors');
const http = require('http');
const WebSocket = require('ws');
const { initDatabase, readDB, writeDB } = require('./database');

const app = express();
const PORT = 3001;
const WS_PORT = 3002;

// Initialize JSON database file
initDatabase();

// Middleware
app.use(cors());
app.use(express.json());

// Active connections references
let esp32Socket = null;
let esp32IP = '';
let lastDbWriteTime = 0;

// Express REST API Routes
// 1. User Login
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  try {
    const dbData = readDB();
    const user = dbData.users.find(
      u => u.username.toLowerCase() === username.toLowerCase() && u.pass === password
    );

    if (user) {
      res.json({ success: true, user: { name: user.name, username: user.username } });
    } else {
      res.status(401).json({ success: false, error: 'Invalid username or password.' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Login verification failed.' });
  }
});

// 2. User Registration
app.post('/api/auth/signup', (req, res) => {
  const { name, username, password } = req.body;
  if (!name || !username || !password) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const dbData = readDB();
    const existing = dbData.users.find(
      u => u.username.toLowerCase() === username.toLowerCase()
    );

    if (existing) {
      return res.status(409).json({ error: 'Username already registered.' });
    }

    dbData.users.push({ name, username, pass: password });
    writeDB(dbData);
    
    res.status(201).json({ success: true, username });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Account registration failed.' });
  }
});

// 3. Get Appliances
app.get('/api/appliances', (req, res) => {
  try {
    const dbData = readDB();
    const mapped = dbData.appliances.map(app => {
      const isOn = app.isOn === 1 || app.isOn === true;
      return {
        id: app.id,
        name: app.name,
        room: app.room,
        isOn: isOn,
        nominalPower: app.nominalPower,
        energyToday: app.energyToday || 0.0,
        voltage: isOn ? 228.4 : 0,
        current: isOn ? Number((app.nominalPower / 228.4).toFixed(2)) : 0,
        power: isOn ? app.nominalPower : 0,
        isOnline: true,
        lastUpdated: 'Sync'
      };
    });
    res.json(mapped);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to retrieve appliances.' });
  }
});

// 4. Update Appliance State (Relay command to ESP32)
app.post('/api/appliances/toggle', (req, res) => {
  const { id, isOn } = req.body;
  if (!id) return res.status(400).json({ error: 'Appliance ID required.' });

  try {
    const dbData = readDB();
    const appIndex = dbData.appliances.findIndex(a => a.id === id);
    
    if (appIndex !== -1) {
      dbData.appliances[appIndex].isOn = isOn ? 1 : 0;
      writeDB(dbData);
      
      // Relay state packet directly to ESP32 if active
      if (esp32Socket && esp32Socket.readyState === WebSocket.OPEN) {
        console.log(`Relaying toggle command to physical ESP32 for ${id}: ${isOn}`);
        esp32Socket.send(JSON.stringify({ action: 'toggle', id: id }));
      }

      // Broadcast the update to all connected frontends
      broadcastToClients(JSON.stringify({
        event: 'appliance_update',
        id: id,
        isOn: isOn
      }));

      res.json({ success: true, id, isOn });
    } else {
      res.status(404).json({ error: 'Appliance not found.' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Appliance update failed.' });
  }
});

// 5. Connect Backend to Physical ESP32 Node
app.post('/api/devices/connect', (req, res) => {
  const { ip } = req.body;
  if (!ip) return res.status(400).json({ error: 'IP Address required.' });
  
  connectToESP32(ip);
  res.json({ success: true, message: `Connecting to ESP32 at ws://${ip}:81` });
});

// 6. Historical Telemetry Logs
app.get('/api/telemetry/history', (req, res) => {
  try {
    const dbData = readDB();
    // Return last 20 records chronologically to populate the line chart
    const logs = dbData.telemetry_logs.slice(-20).map(log => ({
      time: new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      voltage: log.voltage,
      current: log.current,
      power: log.power,
      energy: log.energy
    }));
    res.json(logs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch telemetry logs.' });
  }
});

// Start Express Server
const expressServer = app.listen(PORT, () => {
  console.log(`Express REST HTTP Server running on http://localhost:${PORT}`);
});

// ====================================================================================
// WebSocket Gateway Server (For React Client Dashboards)
// ====================================================================================
const wss = new WebSocket.Server({ port: WS_PORT }, () => {
  console.log(`WebSocket Gateway Server running on ws://localhost:${WS_PORT}`);
});

const clients = new Set();

wss.on('connection', (ws) => {
  clients.add(ws);
  console.log(`Dashboard Web Client registered. Active web clients: ${clients.size}`);

  // Send current ESP status immediately on connect
  if (esp32Socket && esp32Socket.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({
      event: 'device_status',
      id: 'ESP32-SEC-01',
      status: 'Connected',
      ipAddress: esp32IP
    }));
  }

  ws.on('message', async (message) => {
    try {
      const payloadString = message.toString();
      const data = JSON.parse(payloadString);
      
      // Handle toggle command from React clients
      if (data.action === 'toggle') {
        const dbData = readDB();
        const appIndex = dbData.appliances.findIndex(a => a.id === data.id);
        
        if (appIndex !== -1) {
          const nextState = dbData.appliances[appIndex].isOn === 1 ? 0 : 1;
          dbData.appliances[appIndex].isOn = nextState;
          writeDB(dbData);
          
          // Relay to ESP32
          if (esp32Socket && esp32Socket.readyState === WebSocket.OPEN) {
            esp32Socket.send(JSON.stringify({ action: 'toggle', id: data.id }));
          }

          // Update all web client interfaces
          broadcastToClients(JSON.stringify({ 
            event: 'appliance_update', 
            id: data.id, 
            isOn: nextState === 1 
          }));
        }
      }
    } catch (err) {
      console.error('Error processing dashboard client command:', err);
    }
  });

  ws.on('close', () => {
    clients.delete(ws);
    console.log(`Dashboard Web Client disconnected. Active web clients: ${clients.size}`);
  });
});

// Broadcast to React Clients
function broadcastToClients(messageString) {
  clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(messageString);
    }
  });
}

// Connect Backend Client to Physical ESP32
function connectToESP32(ip) {
  if (!ip) return;
  esp32IP = ip;
  
  if (esp32Socket) {
    esp32Socket.close();
  }
  
  console.log(`Connecting Node backend to ESP32 board at ws://${ip}:81`);
  
  try {
    const ws = new WebSocket(`ws://${ip}:81`);
    esp32Socket = ws;
    
    ws.on('open', () => {
      console.log(`Successfully connected Node backend to ESP32 at ${ip}`);
      broadcastToClients(JSON.stringify({
        event: 'device_status',
        id: 'ESP32-SEC-01',
        status: 'Connected',
        ipAddress: ip
      }));
    });
    
    ws.on('message', (message) => {
      try {
        const payloadString = message.toString();
        // Broadcast telemetry straight to React clients
        broadcastToClients(payloadString);
        
        // Log to db.json (rate-limited to 6 seconds)
        const now = Date.now();
        if (now - lastDbWriteTime >= 6000) {
          lastDbWriteTime = now;
          const data = JSON.parse(payloadString);
          const voltage = Number(data.voltage) || 0;
          const current = Number(data.current) || 0;
          const power = Number(data.power) || 0;
          const energy = Number(data.energy) || 0;
          
          const dbData = readDB();
          dbData.telemetry_logs.push({
            voltage,
            current,
            power,
            energy,
            timestamp: new Date().toISOString()
          });

          // Cap logs at 100 entries to prevent file growth
          if (dbData.telemetry_logs.length > 100) {
            dbData.telemetry_logs.shift();
          }

          writeDB(dbData);
        }
      } catch (err) {
        console.error('Error logging telemetry:', err);
      }
    });
    
    ws.on('close', () => {
      console.log(`Connection to ESP32 at ${ip} closed. Reconnecting in 5s...`);
      broadcastToClients(JSON.stringify({
        event: 'device_status',
        id: 'ESP32-SEC-01',
        status: 'Offline',
        ipAddress: ip
      }));
      
      // Auto-reconnect loop
      setTimeout(() => {
        if (esp32IP === ip) {
          connectToESP32(ip);
        }
      }, 5000);
    });
    
    ws.on('error', (err) => {
      console.error(`Socket error connecting to ESP32: ${err.message}`);
      ws.close();
    });
  } catch (err) {
    console.error('Failed to initialize connection to ESP32:', err);
  }
}
