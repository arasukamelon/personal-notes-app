import { useParams, useNavigate } from 'react-router-dom';
import { getNote, deleteNote } from '../utils/local-data';
import { showFormattedDate } from '../utils';
import { archiveNote, unarchiveNote } from '../utils/local-data';

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const note = getNote(id);

  if (!note) {
    return <p>Catatan tidak ditemukan</p>;
  }

  function onDelete() {
    const confirmDelete = confirm('Yakin mau hapus catatan ini?');
  if (!confirmDelete) return;
  
    deleteNote(id);
    navigate('/');
  }

function onArchive() {
  archiveNote(id);
  navigate('/');
}

function onUnarchive() {
  unarchiveNote(id);
  navigate('/');
}

  return (
    <div className="detail-page">
      <h1 className="detail-page__title">{note.title}</h1>

      <p className="detail-page__createdAt">
        {showFormattedDate(note.createdAt)}
      </p>

      <p className="detail-page__body">{note.body}</p>

      <div className="detail-page__action">
        <button className="action" onClick={onDelete}>🗑️</button>
        {note.archived ? (
            <button className="action" onClick={onUnarchive}>📤</button>
        ) : (
            <button className="action" onClick={onArchive}>📥</button>
        )}
      </div>
    </div>
  );
}

export default DetailPage;