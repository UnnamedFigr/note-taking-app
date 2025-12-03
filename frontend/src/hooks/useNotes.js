import { useState, useEffect, useCallBack, useCallback } from "react";

export function useNotes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchNotes() {
    setLoading(true);
    setError(null);
    try{
        const response = await fetch("http://localhost:5001/notes");
        if (!response.ok) {
            throw new Error("Failed to fetch notes");
        }
        const data = await response.json();
        setNotes(data);
    } catch(error){
        setError(error.message);
    } finally{
        setLoading(false);
    }
    }

  useEffect(() => {
    fetchNotes();
  }, []);
  return {notes, loading, error, refetch: fetchNotes};
}
