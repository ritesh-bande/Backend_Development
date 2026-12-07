const express = require('express');
const fs = require('fs');
const users = require('./MOCK_DATA.json');

const app = express();
const port = 3000;

// Middleware to parse incoming JSON and form data
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// GET all users (JSON)
app.get('/api/users', (req, res) => {
  return res.json(users);
});

// GET single user by ID
app.get('/api/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((user) => user.id === id);

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  return res.json(user);
});

// GET all users (HTML list)
app.get('/users', (req, res) => {
  const html = `
    <ul>
      ${users.map((user) => `<li>${user.first_name} ${user.last_name}</li>`).join('')}
    </ul>
  `;
  return res.send(html);
});

// POST a new user
app.post('/api/users', (req, res) => {
  const body = req.body;

  // Generate a unique ID safely even after deletions
  const newId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
  const newUser = { id: newId, ...body };
  
  users.push(newUser);

  fs.writeFile('./MOCK_DATA.json', JSON.stringify(users, null, 2), (err) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to save user' });
    }
    return res.status(201).json({ status: 'success', user: newUser,id: users.length+1 });
  });
});

// DELETE a user by ID
app.delete('/api/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const userIndex = users.findIndex((user) => user.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' });
  }

  users.splice(userIndex, 1);

  fs.writeFile('./MOCK_DATA.json', JSON.stringify(users, null, 2), (err) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete user from file' });
    }
    return res.json({ message: 'User deleted successfully' });
  });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
