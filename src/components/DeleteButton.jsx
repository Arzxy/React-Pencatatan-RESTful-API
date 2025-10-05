import React from 'react';
import PropTypes from 'prop-types';
import LocaleContext from '../contexts/LocaleContext';

function DeleteButton({ id, onDelete }) {
  const { locale } = React.useContext(LocaleContext);
  return (
    <button onClick={() => onDelete(id)} className="btn btn-danger">
      {locale === 'ID' ? 'Hapus' : 'Delete'}
    </button>
  );
}

DeleteButton.propTypes = {
  id: PropTypes.string.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default DeleteButton;
