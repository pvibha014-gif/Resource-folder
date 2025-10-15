import React, { useState } from "react";
//import { createNote } from "../api/notesApi";
import { getNotes, createNote, updateNote, deleteNote, searchNotes, Note } from "../api/noteApi";

interface NoteFormProps {
  onNoteAdded: () => void;
}

const NoteForm: React.FC<NoteFormProps> = ({ onNoteAdded }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    await createNote({ title, content });
    setTitle("");
    setContent("");
    onNoteAdded();
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded-xl shadow-md bg-white">
      <h2 className="text-lg font-semibold mb-2">Add a New Note</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 w-full mb-2 rounded"
      />
      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="border p-2 w-full mb-2 rounded"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Add Note
      </button>
    </form>
  );
};

export default NoteForm;
