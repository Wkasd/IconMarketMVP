import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { ensureDBExists, readDB } from './utils/readDB.js';

import authRoutes from './routes/auth.js';
import iconsRoutes from './routes/icons.js';
import cartRoutes from './routes/cart.js';
import profileRoutes from './routes/profile.js';
import downloadRoutes from './routes/download.js';
import authMiddleware from './middleware/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/icons', iconsRoutes);

// protected routes
app.use('/api/cart', authMiddleware, cartRoutes);
app.use('/api/profile', authMiddleware, profileRoutes);

app.use('/api/download', downloadRoutes);

// icons static
import { fileURLToPath } from 'url';
import { Server } from 'node:http';

const serverDir = path.dirname(fileURLToPath(import.meta.url));
const iconsPublicDir = path.join(serverDir, 'public', 'icons');


app.use('/icons', express.static(iconsPublicDir));





function generateIcons() {
  const icons = [];
  const base = [
    ['User', 'ui', 15, 'user'],
    ['Heart', 'social', 10, 'heart'],
    ['Star', 'social', 12, 'star'],
    ['Bell', 'ui', 8, 'bell'],
    ['Chat', 'social', 14, 'chat'],
    ['Home', 'ui', 11, 'home'],
    ['Settings', 'ui', 16, 'settings'],
    ['Search', 'ui', 9, 'search'],
    ['Camera', 'media', 18, 'camera'],
    ['Music', 'media', 17, 'music'],
    ['Play', 'media', 13, 'play'],
    ['Shield', 'security', 20, 'shield'],
    ['Lock', 'security', 19, 'lock'],
    ['Globe', 'ui', 7, 'globe'],
    ['Bolt', 'ui', 6, 'bolt'],
    ['Leaf', 'nature', 9, 'leaf'],
    ['Cloud', 'media', 10, 'cloud'],
    ['Wave', 'media', 15, 'wave'],
    ['Cup', 'food', 8, 'cup'],
    ['Gift', 'food', 14, 'gift'],
    ['Map', 'ui', 16, 'map'],
    ['Cart', 'commerce', 12, 'cart']
  ];

  for (const [name, category, price, slug] of base) {
    const id = slug;
    icons.push({
      id,
      name,
      price,
      imageUrl: `/icons/${slug}.png`,
      category
    });
  }
  return icons;
}

function ensureIconPlaceholders() {
  const iconsDir = path.resolve(process.cwd(), 'public', 'icons');
  if (!fs.existsSync(iconsDir)) fs.mkdirSync(iconsDir, { recursive: true });

  const db = readDB();
  const needed = (db.icons || []).map((i) => path.basename(i.imageUrl));

  for (const file of needed) {
    const fp = path.resolve(iconsDir, file);

    
    if (fs.existsSync(fp)) continue;

    // Заглушка
    const pngTransparent1x1 = Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+nyykAAAAASUVORK5CYII=',
      'base64'
    );
    fs.writeFileSync(fp, pngTransparent1x1);
  }
}


function getInitialDb() {
  return {
    users: [],
    icons: generateIcons()
  };
}

ensureDBExists(getInitialDb());


const db = readDB();
if (!Array.isArray(db.icons) || db.icons.length < 20) {
  db.icons = generateIcons();
}
if (!Array.isArray(db.users)) db.users = [];

// optional: create nothing else here (registration will create users)
if (db.icons.length) ensureIconPlaceholders();

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

