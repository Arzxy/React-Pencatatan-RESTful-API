import React from 'react';
import { getActiveNotes, deleteNote, archiveNote, unarchiveNote } from '../utils/network-data';
import NoteItem from '../components/NoteItem';
import SearchBar from '../components/SearchBar';
import LocaleContext from '../contexts/LocaleContext';

function NotesPage() {
  const { locale } = React.useContext(LocaleContext);
  const [notes, setNotes] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [keyword, setKeyword] = React.useState('');

  async function fetchNotes() {
    setLoading(true);
    const res = await getActiveNotes();
    if (!res.error) setNotes(res.data);
    setLoading(false);
  }

  React.useEffect(() => {
    fetchNotes();
  }, []);

  async function onDelete(id) {
    if (!window.confirm(locale === 'ID' ? 'Yakin ingin menghapus catatan ini?' : 'Are you sure you want to delete this record?')) return;
    await deleteNote(id);
    fetchNotes();
  }

  async function onToggleArchive(id) {
    const note = notes.find((n) => n.id === id);
    if (note && note.archived) {
      await unarchiveNote(id);
    } else {
      await archiveNote(id);
    }
    fetchNotes();
  }

  const filtered = notes.filter((n) =>
    n.title.toLowerCase().includes(keyword.toLowerCase())
  );

  if (loading) return <p className="empty-message">{locale === 'ID' ? 'Memuat...' : 'Load...'}</p>;

  return (
    <section className="page">
      <h2 className="page__title">{locale === 'ID' ? 'Daftar Catatan' : 'Notes List'}</h2>
      <SearchBar keyword={keyword} onChange={setKeyword} />
      <div className="notes-list">
        {filtered.length === 0 ? (
          <p className="empty-message">
            {notes.length === 0 ? (locale === 'ID' ? 'Tidak ada catatan' : 'No notes') : (locale === 'ID' ? 'Tidak ada catatan sesuai pencarian' : 'No records match the search')}
          </p>
        ) : (
          filtered.map((n) => (
            <NoteItem
              key={n.id}
              {...n}
              onDelete={onDelete}
              onToggleArchive={onToggleArchive}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default NotesPage;
