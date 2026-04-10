import { useState } from 'react';
import { getArchivedNotes, unarchiveNote, deleteNote } from '../utils/local-data';
import { showFormattedDate } from '../utils';
import { Link } from 'react-router-dom';

function ArchivePage() {
  const [notes, setNotes] = useState(getArchivedNotes());

  function onUnarchive(id) {
    unarchiveNote(id);
    setNotes(getArchivedNotes());
  }

  function onDelete(id) {
    deleteNote(id);
    setNotes(getArchivedNotes());
  }

  return (
    <>
      <h2>Arsip</h2>

      <div className="notes-list">
        {notes.length === 0 ? (
          <p>Arsip kosong</p>
        ) : (
          notes.map(note => (
            <div className="note-item" key={note.id}>
              <h3>
                <Link to={`/notes/${note.id}`}>{note.title}</Link>
              </h3>

              <p>{showFormattedDate(note.createdAt)}</p>
              <p>{note.body}</p>

              <button onClick={() => onUnarchive(note.id)}>
                Batal Arsip
              </button>

              <button onClick={() => onDelete(note.id)}>
                Hapus
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default ArchivePage;