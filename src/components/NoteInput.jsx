import React from 'react';
import PropTypes from 'prop-types';
import LocaleContext from '../contexts/LocaleContext';

class NoteInput extends React.Component {
  constructor(props) {
    super(props);
    this.state = { title: '', body: '' };

    this.handleTitle = this.handleTitle.bind(this);
    this.handleBody = this.handleBody.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleTitle(e) {
    this.setState({ title: e.target.value });
  }

  handleBody(e) {
    this.setState({ body: e.target.value });
  }

  handleSubmit(e) {
    e.preventDefault();
    if (!this.state.title.trim()) return alert(this.context.locale === 'ID' ? 'Judul wajib diisi' : 'Title is required');
    this.props.onAdd({ title: this.state.title, body: this.state.body });
    this.setState({ title: '', body: '' });
  }

  render() {
    const { locale } = this.context;
    return (
      <form onSubmit={this.handleSubmit} className="note-form">
        <input
          type="text"
          placeholder={locale === 'ID' ? 'Judul Catatan' : 'Note Title'}
          value={this.state.title}
          onChange={this.handleTitle}
          className="input-text"
        />
        <textarea
          placeholder={locale === 'ID' ? 'Tuliskan Catatan...' : 'Write your note...'}
          value={this.state.body}
          onChange={this.handleBody}
          className="textarea"
        />
        <button type="submit" className="btn btn-primary">{locale === 'ID' ? 'Tambah' : 'Add'}</button>
      </form>
    );
  }
}

NoteInput.propTypes = {
  onAdd: PropTypes.func.isRequired,
};

NoteInput.contextType = LocaleContext;

export default NoteInput;
