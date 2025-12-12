import { useState, useEffect } from "react";

export function useNotes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const BASE_URL = "http://localhost:5001/notes";

  async function fetchNotes() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(BASE_URL);
      if (!response.ok) throw new Error("Failed to fetch notes");
      const data = await response.json();
      setNotes(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }
  async function createNote(description) {
    try {
      const response = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description }),
      });
      if (!response.ok) throw new Error("Failed to create note");
      const { message = 'none' } = await response.json();
      console.log(message);
      await fetchNotes(); // Refresh list
      return true; // Success
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function deleteNote(id) {
    try {
      const response = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Failed to delete note");
      await fetchNotes(); // Refresh list
    } catch (err) {
      setError(err.message);
    }
  }

  // --- UPDATE (PUT) ---
  async function updateNote(id, description) {
    try {
      const response = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description }),
      });
      if (!response.ok) throw new Error("Failed to update note");
      await fetchNotes(); // Refresh list
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  // Initial Fetch
  useEffect(() => {
    fetchNotes();
  }, []);

  // Return state AND logic functions
  return { 
    notes, 
    loading, 
    error, 
    refetch: fetchNotes,
    createNote,
    deleteNote,
    updateNote
  };
}