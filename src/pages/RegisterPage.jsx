import React from 'react';
import { useNavigate } from 'react-router-dom';
import { register } from '../utils/network-data';
import LocaleContext from '../contexts/LocaleContext';

function RegisterPage() {
  const { locale } = React.useContext(LocaleContext);
  const navigate = useNavigate();
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert(locale === 'ID' ? 'Konfirmasi password tidak cocok' : 'Confirm password does not match');
      return;
    }
    setLoading(true);
    const res = await register({ name, email, password });
    setLoading(false);
    if (!res.error) {
      alert(locale === 'ID' ? 'Registrasi berhasil. Silakan login.' : 'Registration successful. Please log in.');
      navigate('/login');
    } else {
      alert(res.message || locale === 'ID' ? 'Registrasi gagal' : 'Registration failed');
    }
  }

  return (
    <section className="page">
      <h2 className="page__title">{locale === 'ID' ? 'Daftar' : 'List'}</h2>
      <form onSubmit={onSubmit} className="note-form">
        <input
          type="text"
          placeholder={locale === 'ID' ? 'Nama' : 'Name'}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input-text"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input-text"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input-text"
          required
        />
        <input
          type="password"
          placeholder={locale === 'ID' ? 'Konfirmasi Password' : 'Confirm Password'}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="input-text"
          required
        />
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? (locale === 'ID' ? 'Mendaftar...' : 'Register...') : (locale === 'ID' ? 'Daftar' : 'List')}
        </button>
      </form>
    </section>
  );
}

export default RegisterPage;
