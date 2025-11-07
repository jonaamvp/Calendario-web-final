import express from 'express';
import { openDb } from './db';
import { authMiddleware, AuthRequest } from './middleware';
const router = express.Router();

router.use(authMiddleware);

router.get('/', async (req: AuthRequest, res) => {
  const db = await openDb();
  const rows = await db.all('SELECT * FROM events WHERE userId = ?', req.user.id);
  res.json(rows);
});

router.post('/', async (req: AuthRequest, res) => {
  const db = await openDb();
  const { title, description, startISO, endISO } = req.body;
  const result = await db.run('INSERT INTO events (userId, title, description, startISO, endISO) VALUES (?,?,?,?,?)',
    req.user.id, title, description, startISO, endISO);
  res.json({ id: result.lastID });
});

router.put('/:id', async (req: AuthRequest, res) => {
  const db = await openDb();
  const { id } = req.params;
  const { title, description, startISO, endISO } = req.body;
  await db.run('UPDATE events SET title=?, description=?, startISO=?, endISO=? WHERE id=? AND userId=?',
    title, description, startISO, endISO, id, req.user.id);
  res.json({ ok: true });
});

router.delete('/:id', async (req: AuthRequest, res) => {
  const db = await openDb();
  const { id } = req.params;
  await db.run('DELETE FROM events WHERE id=? AND userId=?', id, req.user.id);
  res.json({ ok: true });
});

export default router;
