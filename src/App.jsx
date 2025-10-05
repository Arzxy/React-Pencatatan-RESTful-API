import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { LocaleProvider } from './contexts/LocaleContext';
import { AuthProvider } from './contexts/AuthContext';
import Navigation from './components/Navigation';
import NotesPage from './pages/NotesPage';
import NoteDetailPage from './pages/NoteDetailPage';
import AddPage from './pages/AddPage';
import ArchivePage from './pages/ArchivePage';
import NotFound from './pages/NotFound';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import { getUserLogged } from './utils/network-data';

function App() {
  const [authedUser, setAuthedUser] = React.useState(null);
  const [initializing, setInitializing] = React.useState(true);
  const [locale, setLocale] = React.useState(localStorage.getItem('locale') || 'ID');
  const [theme, setTheme] = React.useState(localStorage.getItem('theme') || 'light');

  React.useEffect(() => {
    async function init() {
      const res = await getUserLogged();
      if (!res.error) setAuthedUser(res.data);
      setInitializing(false);
    }
    init();
  }, []);

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleLocale = () => {
    setLocale((prevLocale) => {
      const newLocale = prevLocale === 'ID' ? 'EN' : 'ID';
      localStorage.setItem('locale', newLocale);
      return newLocale;
    });
  };

  const contextValue = React.useMemo(() => {
    return { locale, toggleLocale };
  }, [locale]);

  function toggleTheme() {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  }

  if (initializing) return <p className="page">Memuat aplikasi...</p>;

  return (
    <AuthProvider value={{ authedUser, setAuthedUser }}>
      <ThemeProvider value={{ theme, toggleTheme }}>
        <LocaleProvider value={contextValue}>
          <div className="app-container">
            <header>
              <Navigation />
            </header>

            <main>
              {!authedUser ? (
                <Routes>
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
              ) : (
                <Routes>
                  <Route path="/" element={<NotesPage />} />
                  <Route path="/notes/new" element={<AddPage />} />
                  <Route path="/notes/:id" element={<NoteDetailPage />} />
                  <Route path="/archive" element={<ArchivePage />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              )}
            </main>
          </div>
        </LocaleProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
