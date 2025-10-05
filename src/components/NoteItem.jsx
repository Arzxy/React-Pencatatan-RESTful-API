import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import DeleteButton from './DeleteButton';
import ArchiveButton from './ArchiveButton';

function NoteItem({ id, title, body, createdAt, archived, onDelete, onToggleArchive }) {
  return (
    <article className="note-item">
      <div className="note-item__header">
        <h3 className="note-item__title">
          <Link to={`/notes/${id}`}>{title}</Link>
        </h3>
        <small className="note-item__date">
          {new Date(createdAt).toLocaleString()}
        </small>
      </div>

      <p className="note-item__body">{body}</p>

      <div className="note-item__actions">
        <ArchiveButton id={id} archived={archived} onToggleArchive={onToggleArchive} />
        <DeleteButton id={id} onDelete={onDelete} />
      </div>
    </article>
  );
}

NoteItem.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  createdAt: PropTypes.string.isRequired,
  archived: PropTypes.bool.isRequired,
  onDelete: PropTypes.func.isRequired,
  onToggleArchive: PropTypes.func.isRequired,
};

export default NoteItem;
