const express = require('express');
const connect = require('./db/connect');
const userRoutes = require('./routes/routes-user');

const app = express();
const port = 8080;

// Connect to database
connect();

// Middleware
app.use(express.json());

// Routes
app.use('/users', userRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to User API' });
});

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});