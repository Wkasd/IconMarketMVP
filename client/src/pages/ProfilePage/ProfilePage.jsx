import React, { useEffect, useState } from 'react';
import api from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { toast } from '../../components/Toast/Toast.jsx';

export default function ProfilePage() {
  const { balance, updateBalance, isAuthed, logout } = useAuth();
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    const res = await api.get('/profile/purchases');
    setPurchases(res.data);
  };

  useEffect(() => {
    if (!isAuthed) return;
    load().catch((e) => toast('danger', e?.response?.data?.message || 'Ошибка загрузки покупок'));
  }, [isAuthed]);

  const onTopUp = async () => {
    setLoading(true);
    try {
      await api.post('/profile/balance');
      toast('success', 'Баланс пополнен (+100)');
      await updateBalance();
      await load();
    } catch (e) {
      toast('danger', e?.response?.data?.message || 'Ошибка пополнения');
    } finally {
      setLoading(false);
    }
  };

  const onDownload = async (purchase) => {
    window.location.href = purchase.downloadUrl;
  };

  return (
    <div className="container" style={{ padding: '22px 0' }}>
      <h2 style={{ margin: '0 0 14px' }}>Личный кабинет</h2>

      <div className="card" style={{ padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <div style={{ color: 'rgba(232,238,252,.75)' }}>Ваш баланс</div>
          <div style={{ fontWeight: 900, fontSize: 24 }}>{balance} монет</div>
        </div>
        <button className={'btn btnPrimary'} onClick={onTopUp} disabled={loading}>
          Пополнить на 100 монет
        </button>
      </div>

      <h3 style={{ marginTop: 18 }}>Купленные иконки</h3>

      {purchases.length === 0 ? <div>Пока нет покупок.</div> : null}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 12 }}>
        {purchases.map((p) => (
          <div key={p.purchaseId} className="card" style={{ padding: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontWeight: 800 }}>{p.iconName}</div>
              <div style={{ color: 'rgba(232,238,252,.75)', fontSize: 13 }}>Дата: {new Date(p.purchaseId).toString() === 'Invalid Date' ? '' : ''}{''}</div>
            </div>
            <button className={'btn btnPrimary'} onClick={() => onDownload(p)}>
              Скачать
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

