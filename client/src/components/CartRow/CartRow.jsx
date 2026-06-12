import React from 'react';
import styles from './cartRow.module.css';

export default function CartRow({ item, onChangeQty, onRemove }) {
  return (
    <div className={styles.row + ' card'}>
      <div className={styles.left}>
        <img className={styles.icon} src={item.imageUrl} alt={item.iconName} />
        <div>
          <div className={styles.name}>{item.iconName}</div>
          <div className={styles.unit}>Цена: {item.price} монет</div>
        </div>
      </div>

      <div className={styles.right}>
        <input
          className={styles.qty}
          type="number"
          min="1"
          value={item.quantity}
          onChange={(e) => onChangeQty(item.iconId, Number(e.target.value))}
        />
        <div className={styles.lineTotal}>{item.quantity * item.price} монет</div>
        <button className={'btn btnDanger ' + styles.remove} onClick={() => onRemove(item.iconId)}>
          Удалить
        </button>
      </div>
    </div>
  );
}

