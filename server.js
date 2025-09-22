// server.js
import express from 'express';
import fs from 'fs';
import path from 'path';

const app = express();
const PORT = 4000;

// Endpoint GET /api/lottery?number=12345
app.get('/api/lottery', (req, res) => {
  const queryNumber = req.query.number;

  if (!queryNumber) {
    return res.status(400).json({ error: 'Debe proporcionar un número' });
  }

  const prizesPath = path.join(process.cwd(), 'prizes.json');
  const prizesData = JSON.parse(fs.readFileSync(prizesPath, 'utf-8'));

  const prize = prizesData.find(p => p.number === queryNumber);

  if (prize) {
    return res.json({ winner: true, prize });
  } else {
    return res.json({ winner: false });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

export default app;

