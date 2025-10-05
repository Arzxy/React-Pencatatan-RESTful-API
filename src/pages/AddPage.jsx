import React from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote } from '../utils/network-data';
import NoteInput from '../components/NoteInput';
import LocaleContext from '../contexts/LocaleContext';

function AddPage() {
  const { locale } = React.useContext(LocaleContext);
  const navigate = useNavigate();

  async function onAdd(note) {
    await addNote(note);
    navigate('/');
  }

  return (
    <section className="page">
      <h2 className="page__title">{locale === 'ID' ? 'Tambah Catatan' : 'Add Note'}</h2>
      <NoteInput onAdd={onAdd} />
    </section>
  );
}

export default AddPage;
