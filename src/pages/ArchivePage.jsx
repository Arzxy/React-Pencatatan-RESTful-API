import React from 'react';
import { getArchivedNotes, deleteNote, unarchiveNote } from '../utils/network-data';
import NoteItem from '../components/NoteItem';
import LocaleContext from '../contexts/LocaleContext';

function ArchivePage() {
  const { locale } = React.useContext(LocaleContext);
  const [notes, setNotes] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  async function fetchArchived() {
    setLoading(true);
    const res = await getArchivedNotes();
    if (!res.error) setNotes(res.data);
    setLoading(false);
  }

  React.useEffect(() => {
    fetchArchived();
  }, []);

  async function onDelete(id) {
    if (!window.confirm(locale === 'ID' ? 'Hapus catatan arsip ini?' : 'Delete this archive record?')) return;
    await deleteNote(id);
    fetchArchived();
  }

  async function onToggleArchive(id) {
    await unarchiveNote(id);
    fetchArchived();
  }

  if (loading) return <p className="empty-message">{locale === 'ID' ? 'Memuat...' : 'Load...'}</p>;

  return (
    <section className="page">
      <h2 className="page__title">{locale === 'ID' ? 'Arsip' : 'Archive'}</h2>
      <div className="notes-list">
        {notes.length === 0 ? (
          <p className="empty-message">{locale === 'ID' ? 'Arsip kosong' : 'Archive is empty'}</p>
        ) : (
          notes.map((n) => (
            <NoteItem key={n.id} {...n} onDelete={onDelete} onToggleArchive={onToggleArchive} />
          ))
        )}
      </div>
    </section>
  );
}

export default ArchivePage;
