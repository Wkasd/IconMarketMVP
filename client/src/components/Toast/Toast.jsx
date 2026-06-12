import React, { useEffect, useState } from 'react';
import styles from './toast.module.css';

let pushToast = null;

export function toast(type, message, duration = 2500) {
  if (pushToast) pushToast({ type, message, duration });
}

export default function Toast() {
  const [toastState, setToastState] = useState(null);

  useEffect(() => {
    pushToast = (payload) => setToastState(payload);
    return () => {
      pushToast = null;
    };
  }, []);

  useEffect(() => {
    if (!toastState) return;
    const t = setTimeout(() => setToastState(null), toastState.duration || 2500);
    return () => clearTimeout(t);
  }, [toastState]);

  if (!toastState) return null;
  return (
    <div className={styles.wrap}>
      <div className={styles.toast + ' ' + (toastState.type ? styles[toastState.type] : '')}>
        {toastState.message}
      </div>
    </div>
  );
}

