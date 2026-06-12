import express from 'express';
import { ensureDBExists, readDB } from '../utils/readDB.js';

const router = express.Router();

function iconToSvgString(icon) {
  const bg = 'rgba(109,94,252,.18)';
  const stroke = 'rgba(109,94,252,.65)';
  const text = encodeURIComponent(icon.name?.slice(0, 2).toUpperCase() || 'IC');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">
  <rect x="8" y="8" width="240" height="240" rx="28" fill="${bg}" stroke="${stroke}" stroke-width="8"/>
  <text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-family="Arial, sans-serif" font-size="74" fill="rgba(232,238,252,0.95)">${text}</text>
</svg>`;
}

router.get('/:purchaseId', (req, res) => {
  ensureDBExists({ users: [], icons: [] });
  const { purchaseId } = req.params;
  const token = String(req.query.token || '');

  const db = readDB();
  let found = null;
  for (const u of db.users) {
    const p = (u.purchases || []).find((x) => x.purchaseId === purchaseId && x.downloadToken === token);
    if (p) {
      found = { user: u, purchase: p };
      break;
    }
  }

  if (!found) return res.status(404).json({ message: 'Не найдено' });

  const icon = db.icons.find((i) => i.id === found.purchase.iconId);
  if (!icon) return res.status(404).json({ message: 'Не найдено' });

  const svg = iconToSvgString(icon);
  const fileName = `${icon.id}.svg`;

  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
  res.status(200).send(svg);
});

export default router;


