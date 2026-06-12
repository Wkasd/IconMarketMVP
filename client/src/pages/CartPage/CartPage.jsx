import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCart } from '../../context/CartContext.jsx';
import CartRow from '../../components/CartRow/CartRow.jsx';
import { toast } from '../../components/Toast/Toast.jsx';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, clearCart, totalItems, totalPrice } = useCart();
  const { updateBalance } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onCheckout = async () => {
    if (items.length === 0) return;
    setLoading(true);
    try {
      const res = await api.post('/cart/checkout', { items: items.map((x) => ({ iconId: x.iconId, quantity: x.quantity })) });
      toast('success', 'Покупка успешно оформлена');
      clearCart();
      await updateBalance();
      navigate('/profile');
    } catch (e) {
      toast('danger', e?.response?.data?.message || 'Ошибка оформления покупки');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '22px 0' }}>
      <h2 style={{ margin: '0 0 14px' }}>Корзина</h2>

      {items.length === 0 ? <div>Корзина пустая.</div> : null}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {items.map((item) => (
          <CartRow
            key={item.iconId}
            item={item}
            onChangeQty={(iconId, q) => updateQuantity(iconId, q)}
            onRemove={(iconId) => removeFromCart(iconId)}
          />
        ))}
      </div>

      <div className="card" style={{ marginTop: 16, padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div>
          <div style={{ color: 'rgba(232,238,252,.75)' }}>Всего позиций: {totalItems}</div>
          <div style={{ fontWeight: 800, fontSize: 18 }}>Итого: {totalPrice} монет</div>
        </div>
        <button className={'btn btnPrimary'} onClick={onCheckout} disabled={loading || items.length === 0}>
          {loading ? 'Оформляем...' : 'Купить'}
        </button>
      </div>
    </div>
  );
}

