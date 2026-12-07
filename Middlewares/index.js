const express = require('express');
const app = express();
const PORT = 3000;

// Built-in middleware to parse JSON bodies
app.use(express.json());

// Example custom middleware (runs on every request)
app.use((req, res, next) => {
  console.log(`${req.method} request made to: ${req.url}`);
  next(); // Pass control to the next middleware/route
});

// Basic GET route
app.get('/', (req, res) => {
    console.log('GET request received at /');
  res.send('Hello! Express server is running.');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
