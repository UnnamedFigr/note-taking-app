import { useState } from "react";

function NoteForm({onCreate}) {
    const [description, setDescription] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!description.trim()) return;
        const success = await onCreate(description);
        if (success) setDescription(''); 
    }

    return(
        <form onSubmit={handleSubmit}>
            <input  
                type="text"
                value={description}
                onChange={ (e) => setDescription(e.target.value) }
                placeholder="Write your note here..."
                required
            />
            <button type="submit">add note</button>
        </form>
    );
}
export default NoteForm;