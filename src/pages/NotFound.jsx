import React from 'react';
import { Link } from 'react-router-dom';
import LocaleContext from '../contexts/LocaleContext';

function NotFound() {
  const { locale } = React.useContext(LocaleContext);
  return (
    <section className="page not-found">
      <h2 className="page__title">404</h2>
      <p>{locale === 'ID' ? 'Halaman tidak ditemukan.' : 'Page not found.'}</p>
      <Link to="/">{locale === 'ID' ? 'Kembali ke beranda' : 'Return to homepage'}</Link>
    </section>
  );
}

export default NotFound;
