import { useEffect, useState } from "react";
import "./App.css";
import { useNotes } from "./hooks/useNotes";
function App() {
  const { notes, loading, error, refetch } = useNotes();
  const [noteDescription, setNoteDescription] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  const startEditing = (note) => {
    setEditId(note.id);
    setEditText(note.description);
  }
  const stopEditing = () => {
    setEditId(null);
    setEditText('');
  }
  
  const handleUpdate = async (id) => {
    if(!editText.trim()) { 
        console.log("Empty text, returning.")
        return;
      }
    try{
      const response = await fetch(`http://localhost:5001/notes/${id}`, {
        method: 'PUT',
        headers: {
          "Content-Type" : "application/json",
        },
        body: JSON.stringify({description: editText}),
      })
      if(!response.ok) {
        throw new Error('Failed to update note');
      }
      console.log(await response.json());
      console.log("Successfully updated note");
      setEditId(null);
      setEditText('');
      refetch();
    } catch(error){
      console.error(error.message);
    }
  }
  
  const handleDeleteNote = async (id) => {
    try {
      const response = await fetch(`http://localhost:5001/notes/${id}`, {
        method: "Delete",
      });
      if (!response.ok) {
        throw new Error("Error deleting note");
      }
      console.log(`Successfully deleted note with id: ${id}`);
      refetch();
    } catch (error) {
      console.error(error.message);
    }
  };
  const handleCreateNote = async (e) => {
    e.preventDefault();
    if (!noteDescription.trim()) return;
    try {
      const response = await fetch("http://localhost:5001/notes", {
        method: "Post",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          description: noteDescription,
        }),
      });
      if (!response.ok) {
        throw new Error("Error creating note");
      }
      setNoteDescription("");
      refetch()
      console.log("New note added successfully");
    } catch (error) {
      console.error(error.message);
    }
  };

  if (loading) return <p>Loading notes...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
  return (
    <div>
      <div>
        <form onSubmit={handleCreateNote}>
          <input
            style={{ display: "block" }}
            type="text"
            value={noteDescription}
            onChange={(e) => {
              setNoteDescription(e.target.value);
            }}
            placeholder="Write note description . . ."
            required
          />
          <button type="submit">Add note</button>
        </form>
      </div>
      <h1>Note list:</h1>
      <button onClick={refetch}>List notes</button>
      <ul>
        {notes.map
        ( 
          (note) =>
          (
            <li key={note.id}>
              {
                editId === note.id ? 
                (
                  <>
                  <input
                    onChange={(e) => {setEditText(e.target.value)}}
                    value = {editText}
                    />
                  <button type="submit"  onClick={() => {handleUpdate(note.id)}}>Save</button>
                  <button onClick={stopEditing}>Cancel</button>
                  </>
                ) : (
                  <>
                  <span>ID {note.id}: {note.description} </span>
                  <button onClick={() => {handleDeleteNote(note.id)}}>X</button>
                  <button onClick={() => {startEditing(note)}}>Edit</button>
                  </>
                )
              }
            </li>
          )
        )}
      </ul>
    </div>
  );
}
export default App;