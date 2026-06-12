import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="container" style={{ padding: '26px 0' }}>
      <div className="card" style={{ padding: 18 }}>
        <h2 style={{ marginTop: 0 }}>404</h2>
        <div style={{ color: 'rgba(232,238,252,.75)' }}>Страница не найдена.</div>
        <div style={{ marginTop: 14 }}>
          <Link className={'btn btnPrimary'} to="/catalog">
            На каталог
          </Link>
        </div>
      </div>
    </div>
  );
}

