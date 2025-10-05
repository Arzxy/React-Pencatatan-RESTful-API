import React from 'react';
import PropTypes from 'prop-types';
import LocaleContext from '../contexts/LocaleContext';

function ArchiveButton({ id, archived, onToggleArchive }) {
  const { locale } = React.useContext(LocaleContext);
  return (
    <button
      onClick={() => onToggleArchive(id)}
      className={`btn ${archived ? 'btn-secondary' : 'btn-primary'}`}
    >
      {archived ? (locale === 'ID' ? 'Batal Arsip' : 'Cancel Archive') : (locale === 'ID' ? 'Arsipkan' : 'Archive')}
    </button>
  );
}

ArchiveButton.propTypes = {
  id: PropTypes.string.isRequired,
  archived: PropTypes.bool.isRequired,
  onToggleArchive: PropTypes.func.isRequired,
};

export default ArchiveButton;
