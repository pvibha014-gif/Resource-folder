import React, { useEffect, useState } from "react";
import { getNotes, searchNotes, Note } from "./api/noteApi";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

const NotesPage: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [search, setSearch] = useState("");

  const fetchNotes = async () => {
    const data = await getNotes();
    setNotes(data);
  };

  const handleSearch = async () => {
    if (!search.trim()) {
      fetchNotes();
    } else {
      const results = await searchNotes(search);
      setNotes(results);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6">📝 Notes App</h1>

      <div className="flex mb-4 gap-2">
        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 w-full rounded"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Search
        </button>
      </div>

      <NoteForm onNoteAdded={fetchNotes} />
      <NoteList notes={notes} refreshNotes={fetchNotes} />
    </div>
  );
};

export default NotesPage;
