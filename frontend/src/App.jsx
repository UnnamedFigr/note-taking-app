import { useState } from "react";
import "./App.css";
import { useNotes } from "./hooks/useNotes";
import NoteForm from "./Components/NoteForm";

function App() {
  
  const { 
    notes, loading, error, refetch, 
    createNote, deleteNote, updateNote 
  } = useNotes();

  const [noteDescription, setNoteDescription] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  // --- UI HANDLERS  ---

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    if (!noteDescription.trim()) return;
    
    const success = await createNote(noteDescription);
    if (success) setNoteDescription(""); 
  };

  const handleUpdateSubmit = async (id) => {
    if (!String(editText).trim()) return;

    const success = await updateNote(id, editText);
    if (success) {
        setEditId(null);
        setEditText('');
    }
  };

  const startEditing = (note) => {
    setEditId(note.id);
    setEditText(note.description); 
  };

  const stopEditing = () => {
    setEditId(null);
    setEditText('');
  };

  if (loading) return <p>Loading notes...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div>
      <div>
        <NoteForm onCreate={createNote} />
        {/* <form onSubmit={handleCreateSubmit}>
          <input
            style={{ display: "block" }}
            type="text"
            value={noteDescription}
            onChange={(e) => setNoteDescription(e.target.value)}
            placeholder="Write note description..."
            required
          />
          <button type="submit">Add note</button>
        </form> */}
      </div>

      <h1>Note list:</h1>
      <button onClick={refetch}>Refresh</button>
      <ul>
        { notes.map((note) => (
            <li key={note.id}>
              {editId === note.id ? (
                <>
                  <input
                    onChange={(e) => setEditText(e.target.value)}
                    value={editText}
                  />
                  <button onClick={() => handleUpdateSubmit(note.id)}>Save</button>
                  <button onClick={stopEditing}>Cancel</button>
                </>
              ) : (
                <>
                  <span>ID {note.id}: {note.description} </span>
                  <button onClick={() => deleteNote(note.id)}>X</button>
                  <button onClick={() => startEditing(note)}>Edit</button>
                </>
              )}
            </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
