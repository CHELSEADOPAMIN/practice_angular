const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/stats', (req, res) => {
  res.json({ users: 128, orders: 42, errorsToday: 3 });
});

app.get('/orders', (req, res) => {
  res.json([
    { id: 1001, customer: 'Alice', status: 'PAID', total: 120 },
    { id: 1002, customer: 'Bob', status: 'PENDING', total: 60 },
    { id: 1003, customer: 'Chen', status: 'FAILED', total: 15 },
  ]);
});

app.listen(3001, () => console.log('API running on http://localhost:3001'));
