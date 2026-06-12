import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { ensureDBExists, readDB } from '../utils/readDB.js';
import { writeDB } from '../utils/writeDB.js';

const router = express.Router();

const makeInitialDb = () => ({
  users: [],
  icons: []
});

function pickUserSafe(user) {
  return { id: user.id, email: user.email, balance: user.balance };
}

router.post('/register', async (req, res) => {
  ensureDBExists(makeInitialDb());
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ message: 'Требуются email и пароль' });

  const db = readDB();

  const exists = db.users.some((u) => u.email.toLowerCase() === String(email).toLowerCase());
  if (exists) return res.status(409).json({ message: 'Пользователь уже существует' });


  const passwordHash = await bcrypt.hash(String(password), 10);
  const id = String(Date.now());

  const user = {
    id,
    email: String(email),
    passwordHash,
    balance: 500,
    purchases: []
  };

  db.users.push(user);
  writeDB(db);

  const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET, { subject: user.id, expiresIn: '7d' });
  return res.status(201).json({ user: pickUserSafe(user), token });
});

router.post('/login', async (req, res) => {
  ensureDBExists(makeInitialDb());
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

  const db = readDB();
  const user = db.users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());
  if (!user) return res.status(401).json({ message: 'Неверные учетные данные' });


  const ok = await bcrypt.compare(String(password), user.passwordHash);
  if (!ok) return res.status(401).json({ message: 'Неверные учетные данные' });


  const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET, { subject: user.id, expiresIn: '7d' });
  return res.json({ user: pickUserSafe(user), token });
});

export default router;

