import React from 'react';
import styles from './iconCard.module.css';

export default function IconCard({ icon, onAdd }) {
  return (
    <div className={styles.card + ' card'}>
      <div className={styles.imageWrap}>
        <img
          className={styles.image}
          src={icon.imageUrl}


          alt={icon.name}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>

      <div className={styles.meta}>
        <div className={styles.name}>{icon.name}</div>
        <div className={styles.price}>Цена: {icon.price} монет</div>
        <button className={'btn btnPrimary ' + styles.btn} onClick={() => onAdd(icon)}>
          В корзину
        </button>
      </div>
    </div>
  );
}

