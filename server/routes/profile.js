import express from 'express';
import { ensureDBExists, readDB } from '../utils/readDB.js';
import { writeDB } from '../utils/writeDB.js';

const router = express.Router();

router.get('/me', (req, res) => {
  ensureDBExists({ users: [], icons: [] });
  const db = readDB();
  const user = db.users.find((u) => u.id === req.user.id);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });

  res.json({ email: user.email, balance: user.balance });
});

router.post('/balance', (req, res) => {
  ensureDBExists({ users: [], icons: [] });
  const db = readDB();
  const user = db.users.find((u) => u.id === req.user.id);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });

  const add = 100;
  user.balance += add;
  writeDB(db);

  res.json({ newBalance: user.balance });
});

router.get('/purchases', (req, res) => {
  ensureDBExists({ users: [], icons: [] });
  const db = readDB();
  const user = db.users.find((u) => u.id === req.user.id);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });

  const purchases = (user.purchases || []).map((p) => ({
    purchaseId: p.purchaseId,
    iconId: p.iconId,
    iconName: p.iconName,
    downloadUrl: `/api/download/${p.purchaseId}?token=${p.downloadToken}`
  }));

  res.json(purchases);
});

export default router;


