import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import styles from './header.module.css';

export default function Header() {
  const { logout, balance, isAuthed } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className={styles.header}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
        <Link to="/catalog" className={styles.logo}>
          IconMarket
        </Link>

        <nav className={styles.nav}>
          <Link to="/catalog" className={styles.link}>
            Каталог
          </Link>
          {isAuthed ? (
            <>
              <Link to="/cart" className={styles.link}>
                Корзина <span className={styles.badge}>{totalItems}</span>
              </Link>
              <Link to="/profile" className={styles.link}>
                Профиль
              </Link>
              <div className={styles.balance}>Баланс: {balance}</div>
              <button className={'btn btnDanger ' + styles.btn} onClick={onLogout}>
                Выйти
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={styles.link}>
                Вход
              </Link>
              <Link to="/register" className={styles.link}>
                Регистрация
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

