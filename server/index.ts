import express from 'express';
import { POPULAR_ROUTES, RECENT_BOOKINGS, BOOKED_SEATS } from './data';

const app = express();
const port = 3001;

app.use(express.json());

// API Routes

// Get popular routes
app.get('/api/routes', (req, res) => {
  res.json(POPULAR_ROUTES);
});

// Get recent bookings
app.get('/api/bookings/recent', (req, res) => {
  res.json(RECENT_BOOKINGS);
});

// Get booked seats for a specific route
app.get('/api/routes/:id/seats', (req, res) => {
  const { id } = req.params;
  const seats = BOOKED_SEATS[id] || [];
  res.json(seats);
});

// Create a new booking
app.post('/api/bookings', (req, res) => {
  const { routeId, seats, passengerName } = req.body;
  
  if (!routeId || !seats || !passengerName) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Update in-memory booked seats
  if (!BOOKED_SEATS[routeId]) {
    BOOKED_SEATS[routeId] = [];
  }
  BOOKED_SEATS[routeId].push(...seats);

  console.log(`New booking from ${passengerName} for route ${routeId}: seats ${seats.join(', ')}`);
  
  res.status(201).json({ 
    message: 'Booking confirmed',
    bookingId: Math.random().toString(36).substr(2, 9).toUpperCase()
  });
});

// Dummy Auth
app.post('/api/auth/signup', (req, res) => {
  const { name, email, password } = req.body;
  if (name && email && password) {
    console.log(`New user registered: ${name} (${email})`);
    res.json({ message: 'User registered successfully' });
  } else {
    res.status(400).json({ error: 'All fields are required' });
  }
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (email && password) {
    res.json({ 
      user: { id: '1', name: 'User', email },
      token: 'dummy-jwt-token'
    });
  } else {
    res.status(400).json({ error: 'Email and password required' });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
