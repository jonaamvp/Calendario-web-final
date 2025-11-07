import express from 'express';
import { openDb } from './db';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

router.post('/register', async (req, res) => {
  const db = await openDb();
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'username & password required' });
  const hashed = await bcrypt.hash(password, 10);
  try {
    const result = await db.run('INSERT INTO users (username, password) VALUES (?,?)', username, hashed);
    res.json({ id: result.lastID, username });
  } catch (err) {
    res.status(400).json({ error: 'username exists' });
  }
});

router.post('/login', async (req, res) => {
  const db = await openDb();
  const { username, password } = req.body;
  const user = await db.get('SELECT * FROM users WHERE username = ?', username);
  if (!user) return res.status(401).json({ error: 'invalid credentials' });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ error: 'invalid credentials' });
  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '8h' });
  res.json({ token });
});

export default router;
