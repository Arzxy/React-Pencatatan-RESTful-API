import React from 'react';
import { Link } from 'react-router-dom';
import { ThemeConsumer } from '../contexts/ThemeContext';
import { AuthConsumer } from '../contexts/AuthContext';
import LocaleContext from '../contexts/LocaleContext';
import ToggleTheme from './ToggleTheme';
import ToggleLocale from './ToggleLocale';

function Navigation() {
  const { locale } = React.useContext(LocaleContext);
  return (
    <ThemeConsumer>
      {({ theme }) => (
        <AuthConsumer>
          {({ authedUser, setAuthedUser }) => {
            function handleLogout() {
              localStorage.removeItem('accessToken');
              setAuthedUser(null);
            }

            return (
              <nav className="navbar">
                <h1 className="navbar__brand">{locale === 'ID' ? 'Aplikasi Catatan' : 'Notes App'}</h1>
                <ul className="navbar__links">
                  {authedUser ? (
                    <>
                      <div className="navbar__toggle">
                        <li><Link to="/">{locale === 'ID' ? 'Daftar Catatan' : 'Notes List'}</Link></li>
                        <li><Link to="/notes/new">{locale === 'ID' ? 'Tambah Catatan' : 'Add Note'}</Link></li>
                        <li><Link to="/archive">{locale === 'ID' ? 'Arsip' : 'Archive'}</Link></li>
                      </div>
                      <div className="navbar__toggle">
                        <li><ToggleLocale /></li>
                        <li><ToggleTheme /></li>
                        <li><button className="btn btn-danger" onClick={handleLogout}>{locale === 'ID' ? 'Keluar' : 'Logout'}</button></li>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="navbar__toggle">
                        <li><Link to="/login">{locale === 'ID' ? 'Masuk' : 'Login'}</Link></li>
                        <li><Link to="/register">{locale === 'ID' ? 'Daftar' : 'Register'}</Link></li>
                      </div>
                      <div className="navbar__toggle">
                        <li><ToggleLocale /></li>
                        <li><ToggleTheme /></li>
                      </div>
                    </>
                  )}
                </ul>
              </nav>
            );
          }}
        </AuthConsumer>
      )}
    </ThemeConsumer>
  );
}

export default Navigation;
