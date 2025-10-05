import React from 'react';
import PropTypes from 'prop-types';
import LocaleContext from '../contexts/LocaleContext';

function SearchBar({ keyword, onChange }) {
  const { locale } = React.useContext(LocaleContext);
  return (
    <input
      type="text"
      className="search-bar"
      placeholder={locale === 'ID' ? 'Cari Judul ...' : 'Search Title...'}
      value={keyword}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

SearchBar.propTypes = {
  keyword: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default SearchBar;
