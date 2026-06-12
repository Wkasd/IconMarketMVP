import express from 'express';
import { ensureDBExists, readDB } from '../utils/readDB.js';

const router = express.Router();

router.get('/', (req, res) => {
  ensureDBExists({ users: [], icons: [] });
  const db = readDB();

// PNG URL'ы из `server/public/icons`.

  const icons = (db.icons || []).map((i) => {
    const imageUrl = (() => {
      // В БД уже записан обсолютный URL
      if (typeof i.imageUrl === 'string' && i.imageUrl.trim() !== '' && /^https?:\/\//i.test(i.imageUrl.trim())) {
        return i.imageUrl.trim();
      }

      //Относительный путь /icons/<slug>.png — абсолютный на backend.
      const slugBasedPath = (typeof i.imageUrl === 'string' && i.imageUrl.trim() !== '')
        ? i.imageUrl.trim()
        : `/icons/${i.id}.png`;

      return `http://localhost:5000${slugBasedPath.startsWith('/') ? '' : '/'}${slugBasedPath}`;
    })();


    return { ...i, imageUrl };
  });

  res.json(icons);
});


export default router;


