import React, { useEffect, useState } from 'react';
import api from '../../services/api.js';
import IconCard from '../../components/IconCard/IconCard.jsx';
import { useCart } from '../../context/CartContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { toast } from '../../components/Toast/Toast.jsx';

export default function CatalogPage() {
  const { addToCart } = useCart();
  const { isAuthed } = useAuth();

  const [icons, setIcons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/icons')
      .then((res) => setIcons(res.data))
      .catch((e) => toast('danger', e?.response?.data?.message || 'Ошибка загрузки каталога'))
      .finally(() => setLoading(false));
  }, []);

  const onAdd = (icon) => {
    if (!isAuthed) {
      toast('danger', 'Войдите, чтобы покупать');
      return;
    }
    addToCart(icon, 1);
    toast('success', `Добавлено: ${icon.name}`);
  };

  return (
    <div className="container" style={{ padding: '22px 0' }}>
      <h2 style={{ margin: '0 0 14px' }}>Каталог</h2>
      {loading ? <div>Загрузка...</div> : null}
      <div className="grid">
        {icons.map((icon) => (
          <IconCard key={icon.id} icon={icon} onAdd={onAdd} />
        ))}
      </div>
    </div>
  );
}

