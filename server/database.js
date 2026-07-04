const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');

// Initialize database file if it does not exist
function initDatabase() {
  if (!fs.existsSync(dbPath)) {
    const defaultData = {
      users: [
        { name: 'Sarah Jenkins', username: 'sarah_jenkins', pass: 'password123' }
      ],
      appliances: [
        { id: 'app-bulb', name: 'Smart Bulb', room: 'Living Room', isOn: 0, nominalPower: 15, energyToday: 0.0 },
        { id: 'app-fan', name: 'Ceiling Fan', room: 'Living Room', isOn: 0, nominalPower: 75, energyToday: 0.0 },
        { id: 'app-tv', name: 'Smart Television', room: 'Living Room', isOn: 0, nominalPower: 150, energyToday: 0.0 },
        { id: 'app-ac', name: 'Air Conditioner', room: 'Bedroom', isOn: 0, nominalPower: 1600, energyToday: 0.0 },
        { id: 'app-washer', name: 'Washing Machine', room: 'Garage', isOn: 0, nominalPower: 550, energyToday: 0.0 },
        { id: 'app-fridge', name: 'Refrigerator', room: 'Kitchen', isOn: 0, nominalPower: 200, energyToday: 0.0 },
        { id: 'app-heater', name: 'Water Heater', room: 'Bathroom', isOn: 0, nominalPower: 2200, energyToday: 0.0 },
        { id: 'app-laptop', name: 'Pro Laptop Charger', room: 'Office', isOn: 0, nominalPower: 65, energyToday: 0.0 }
      ],
      telemetry_logs: []
    };
    fs.writeFileSync(dbPath, JSON.stringify(defaultData, null, 2), 'utf8');
    console.log('Created and seeded db.json database file.');
  } else {
    // If the database has old email fields, heal it on the fly
    try {
      const raw = fs.readFileSync(dbPath, 'utf8');
      const parsed = JSON.parse(raw);
      if (!parsed.users || !parsed.appliances || !parsed.telemetry_logs) {
        throw new Error("Invalid structure");
      }
      
      let needsRewrite = false;
      parsed.users = parsed.users.map(u => {
        if (u.email && !u.username) {
          needsRewrite = true;
          return { name: u.name, username: u.email.split('@')[0], pass: u.pass };
        }
        return u;
      });

      if (needsRewrite) {
        fs.writeFileSync(dbPath, JSON.stringify(parsed, null, 2), 'utf8');
        console.log('Migrated old database configurations to username schema.');
      }
    } catch (e) {
      console.log('Resetting corrupted db.json database file...');
      try { fs.unlinkSync(dbPath); } catch(err){}
      initDatabase();
    }
  }
}

// Read database helper
function readDB() {
  try {
    if (!fs.existsSync(dbPath)) {
      initDatabase();
    }
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading JSON DB:', err);
    return { users: [], appliances: [], telemetry_logs: [] };
  }
}

// Write database helper
function writeDB(data) {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing JSON DB:', err);
  }
}

module.exports = {
  initDatabase,
  readDB,
  writeDB
};
