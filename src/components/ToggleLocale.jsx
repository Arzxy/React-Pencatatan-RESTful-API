import React from 'react';
import { LocaleConsumer } from '../contexts/LocaleContext';

function ToggleLocale() {
  return (
    <LocaleConsumer>
      {({ locale, toggleLocale }) => {
        return (
          <button onClick={toggleLocale} className="btn btn-secondary" title="Ubah bahasa">
            {locale === 'EN' ? 'ID' : 'EN'}
          </button>
        );
      }}
    </LocaleConsumer>
  );
}

export default ToggleLocale;
