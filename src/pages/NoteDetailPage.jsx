import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/network-data';
import ArchiveButton from '../components/ArchiveButton';
import DeleteButton from '../components/DeleteButton';
import LocaleContext from '../contexts/LocaleContext';

function NoteDetailPage() {
  const { locale } = React.useContext(LocaleContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  async function fetchNote() {
    setLoading(true);
    const res = await getNote(id);
    if (!res.error) setNote(res.data);
    setLoading(false);
  }

  React.useEffect(() => {
    fetchNote();
  }, [id]);

  async function onDeleteHandler() {
    if (!window.confirm(locale === 'ID' ? 'Hapus catatan ini?' : 'Delete this note?')) return;
    await deleteNote(id);
    navigate('/');
  }

  async function onToggleArchiveHandler() {
    if (!note) return;
    if (note.archived) {
      await unarchiveNote(id);
    } else {
      await archiveNote(id);
    }
    navigate('/');
  }

  if (loading) return <p className="empty-message">{locale === 'ID' ? 'Memuat...' : 'Load...'}</p>;
  if (!note) return <p>{locale === 'ID' ? 'Catatan tidak ditemukan.' : 'Note not found.'}</p>;

  return (
    <section className="page note-detail">
      <h2 className="note-detail__title">{note.title}</h2>
      <small className="note-detail__date">{new Date(note.createdAt).toLocaleString()}</small>
      <p className="note-detail__body">{note.body}</p>
      <div className="note-detail__actions">
        <ArchiveButton id={note.id} archived={note.archived} onToggleArchive={onToggleArchiveHandler} />
        <DeleteButton id={note.id} onDelete={onDeleteHandler} />
      </div>
    </section>
  );
}

export default NoteDetailPage;
