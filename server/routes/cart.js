import express from 'express';
import crypto from 'crypto';
import { ensureDBExists, readDB } from '../utils/readDB.js';
import { writeDB } from '../utils/writeDB.js';

const router = express.Router();

router.post('/checkout', (req, res) => {
  ensureDBExists({ users: [], icons: [] });
  const { items } = req.body || {};
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Items required' });
  }

  const db = readDB();
  const user = db.users.find((u) => u.id === req.user.id);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });

  const cart = items
    .map((it) => ({ iconId: String(it.iconId), quantity: Number(it.quantity) || 0 }))
    .filter((x) => x.quantity > 0);

  const iconById = new Map(db.icons.map((i) => [i.id, i]));
  const lineTotal = cart.reduce((sum, it) => {
    const icon = iconById.get(it.iconId);
    if (!icon) return sum;
    return sum + icon.price * it.quantity;
  }, 0);

  if (user.balance < lineTotal) {
    return res.status(400).json({ message: 'Not enough balance' });
  }

  const purchasedItems = [];
  for (const line of cart) {
    const icon = iconById.get(line.iconId);
    if (!icon) continue;

    for (let q = 0; q < line.quantity; q++) {
      const purchaseId = crypto.randomUUID();
      const downloadToken = crypto.randomBytes(16).toString('hex');
      const purchaseDate = new Date().toISOString();

      user.purchases.push({
        purchaseId,
        iconId: icon.id,
        iconName: icon.name,
        purchaseDate,
        downloadToken
      });

      purchasedItems.push({
        purchaseId,
        iconId: icon.id,
        iconName: icon.name,
        purchaseDate,
        downloadToken
      });
    }
  }

  user.balance -= lineTotal;
  writeDB(db);

  res.json({ success: true, newBalance: user.balance, purchasedItems });
});

export default router;

