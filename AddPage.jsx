import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote } from '../utils/local-data';

function AddPage() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const navigate = useNavigate();

  function onSubmit(e) {
    e.preventDefault();

    addNote({ title, body });
    navigate('/');
  }

  return (
    <div className="add-new-page">
  <form onSubmit={onSubmit}>
    <div className="add-new-page__input">
      <input
        className="add-new-page__input__title"
        placeholder="Judul..."
        value={title}
        maxLength={50}
        onChange={(e) => setTitle(e.target.value)}
      />

      <p style={{ 
        fontSize: '12px', 
        opacity: 0.6,
        color: title.length > 50 ? '#CF6679' : 'inherit'}}>
  {title.length}/50 karakter
</p>

      <div
        className="add-new-page__input__body"
        data-placeholder="Tulis catatanmu di sini..."
        contentEditable
        onInput={(e) => setBody(e.target.innerHTML)}
      />
    </div>

    <div className="add-new-page__action">
      <button type="submit" className="action">✔</button>
    </div>
  </form>
</div>
  );
}

export default AddPage;