import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import { toast } from '../../components/Toast/Toast.jsx';
import styles from './auth.module.css';
import { useAuth } from '../../context/AuthContext.jsx';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast('success', 'Вход выполнен');
      navigate('/catalog');
    } catch (err) {
      const msg = err?.response?.data?.message || 'Ошибка входа';
      toast('danger', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '26px 0' }}>
      <div className={'card ' + styles.wrap}>
        <h2 className={styles.title}>Вход</h2>
        <form className={styles.form} onSubmit={onSubmit}>
          <label className={styles.label}>
            Email
            <input className={'input ' + styles.input} value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
          </label>
          <label className={styles.label}>
            Пароль
            <input className={'input ' + styles.input} value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
          </label>
          <button className={'btn btnPrimary ' + styles.submit} type="submit" disabled={loading}>
            {loading ? '...' : 'Войти'}
          </button>
        </form>
        <div className={styles.bottom}>
          Нет аккаунта? <Link to="/register">Регистрация</Link>
        </div>
      </div>
    </div>
  );
}

