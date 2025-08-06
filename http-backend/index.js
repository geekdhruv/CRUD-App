const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
 
const app = express();
const PORT = 4000;
 
app.use(cors());
app.use(express.json());
 
// MySQL Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'NewPassword123!', // Replace with your MySQL password
  database: 'http_demo'
});
 
db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
  } else {
    console.log('Connected to MySQL database');
  }
});
 
// GET /users
app.get('/users', (req, res) => {
  db.query('SELECT * FROM users', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});
 
// POST /users
app.post('/users', (req, res) => {
  const { name, email } = req.body;
  db.query('INSERT INTO users (name, email) VALUES (?, ?)', [name, email], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'User added successfully', id: result.insertId });
  });
});
 
app.put('/users/:id', (req, res) => {
  const userId = req.params.id;
  const { name, email } = req.body;
 
  db.query(
    'UPDATE users SET name = ?, email = ? WHERE id = ?',
    [name, email, userId],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'User updated successfully' });
    }
  );
});
 
app.delete('/users/:id', (req, res) => {
  const userId = req.params.id;
 
  db.query('DELETE FROM users WHERE id = ?', [userId], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'User deleted successfully' });
  });
});
 
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
 