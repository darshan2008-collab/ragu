const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 4000;
const dbPath = path.join(__dirname, 'users.json');

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // Serve index.html

// Initialize JSON database file with a default user if it does not exist
if (!fs.existsSync(dbPath)) {
  const initialData = [
    { username: 'admin', password: 'password123', name: 'System Admin' }
  ];
  fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2), 'utf8');
}

// Helper to read users list
function readUsers() {
  try {
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

// Helper to write users list
function writeUsers(users) {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(users, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to write database file:', err);
  }
}

// REST API Endpoints
// 1. Get List of Registered Users (for demonstration)
app.get('/api/users', (req, res) => {
  const users = readUsers();
  // Map users to remove passwords before returning to UI
  const safeUsers = users.map(u => ({ username: u.username, name: u.name }));
  res.json(safeUsers);
});

// 2. User Registration (Signup)
app.post('/api/register', (req, res) => {
  const { username, password, name } = req.body;
  if (!username || !password || !name) {
    return res.status(400).json({ error: 'All fields (name, username, password) are required.' });
  }

  const users = readUsers();
  const exists = users.some(u => u.username.toLowerCase() === username.toLowerCase());
  
  if (exists) {
    return res.status(409).json({ error: 'Username already exists.' });
  }

  users.push({ username, password, name });
  writeUsers(users);

  res.status(201).json({ message: 'User registered successfully!' });
});

// 3. User Login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  const users = readUsers();
  const user = users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === password);

  if (user) {
    res.json({ message: 'Login successful!', name: user.name });
  } else {
    res.status(401).json({ error: 'Invalid username or password.' });
  }
});

app.listen(PORT, () => {
  console.log(`Demo Authentication server running on http://localhost:${PORT}`);
});
