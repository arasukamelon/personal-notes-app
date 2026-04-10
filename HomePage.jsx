import { useState } from 'react';
import {
  getActiveNotes,
  deleteNote,
  archiveNote,
} from '../utils/local-data';
import { showFormattedDate } from '../utils';
import { Link, useSearchParams } from 'react-router-dom';

function HomePage() {
  const [notes, setNotes] = useState(getActiveNotes());

  // SEARCH PARAM
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';

  // FILTER NOTES
  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(keyword.toLowerCase())
  );

  // DELETE
  function onDelete(id) {
    const confirmDelete = confirm('Yakin mau hapus catatan ini?');
  if (!confirmDelete) return;

    deleteNote(id);
    setNotes(getActiveNotes());
  }

  // ARCHIVE
  function onArchive(id) {
    archiveNote(id);
    setNotes(getActiveNotes());
  }

  return (
    <>
      {/* SEARCH BAR */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="🔍 Cari catatan..."
          value={keyword}
          onChange={(e) =>
            setSearchParams({ keyword: e.target.value })
          }
        />
      </div>

      {/* LIST NOTES */}
      <div className="notes-list">
        {filteredNotes.length === 0 ? (
          <div className="notes-list-empty">
            <p>📭 Tidak ada catatan</p>
             <small>Ayo buat catatan pertamamu!</small>
          </div>
        ) : (
          filteredNotes.map((note) => (
            <div className="note-item" key={note.id}>
              <h3 className="note-item__title">
                <Link to={`/notes/${note.id}`}>
                  {note.title}
                </Link>
              </h3>

              <p className="note-item__createdAt">
                {showFormattedDate(note.createdAt)}
              </p>

              <p className="note-item__body">
                {note.body}
              </p>

              {/* ACTION BUTTONS */}
              <div style={{ marginTop: '10px' }}>
                <button onClick={() => onDelete(note.id)}>
                  Hapus
                </button>

                <button onClick={() => onArchive(note.id)}>
                  Arsipkan
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ADD BUTTON */}
      <div className="homepage__action">
        <Link to="/notes/new" className="action">
          ＋
        </Link>
      </div>
    </>
  );
}

export default HomePage;