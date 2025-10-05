import React from 'react';
import { useNavigate } from 'react-router-dom';
import { login, putAccessToken, getUserLogged } from '../utils/network-data';
import { AuthConsumer } from '../contexts/AuthContext';
import LocaleContext from '../contexts/LocaleContext';

function LoginPage() {
  const navigate = useNavigate();
  const { locale } = React.useContext(LocaleContext);
  
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  return (
    <AuthConsumer>
      {({ setAuthedUser }) => {
        async function onSubmit(e) {
          e.preventDefault();
          setLoading(true);
          const res = await login({ email, password });
          if (!res.error) {
            putAccessToken(res.data.accessToken);
            const userRes = await getUserLogged();
            if (!userRes.error) {
              setAuthedUser(userRes.data);
              navigate('/');
            } else {
              alert('Gagal mengambil data user.');
            }
          } else {
            alert(res.message || 'Login gagal');
          }
          setLoading(false);
        }

        return (
          <section className="page">
            <h2 className="page__title">{locale === 'ID' ? 'Masuk' : 'Login'}</h2>
            <form onSubmit={onSubmit} className="note-form">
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
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? (locale === 'ID' ? 'Memproses...' : 'Proccess...') : (locale === 'ID' ? 'Masuk' : 'Login')}
              </button>
            </form>
          </section>
        );
      }}
    </AuthConsumer>
  );
}

export default LoginPage;
