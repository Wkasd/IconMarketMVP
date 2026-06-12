import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { toast } from '../../components/Toast/Toast.jsx';
import styles from '../LoginPage/auth.module.css';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(email, password);
      toast('success', 'Аккаунт создан (+500 монет)');
      navigate('/catalog');
    } catch (err) {
      const msg = err?.response?.data?.message || 'Ошибка регистрации';
      toast('danger', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '26px 0' }}>
      <div className={'card ' + styles.wrap}>
        <h2 className={styles.title}>Регистрация</h2>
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
            {loading ? '...' : 'Создать аккаунт'}
          </button>
        </form>
        <div className={styles.bottom}>
          Уже есть аккаунт? <Link to="/login">Вход</Link>
        </div>
      </div>
    </div>
  );
}

