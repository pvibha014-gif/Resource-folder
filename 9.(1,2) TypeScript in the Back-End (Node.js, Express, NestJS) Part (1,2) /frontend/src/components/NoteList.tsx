import React from "react";
import { Note, deleteNote, updateNote } from "../api/noteApi";

interface NoteListProps {
  notes: Note[];
  refreshNotes: () => void;
}

const NoteList: React.FC<NoteListProps> = ({ notes, refreshNotes }) => {
  const handleDelete = async (id?: string) => {
    if (!id) return;
    await deleteNote(id);
    refreshNotes();
  };

  const handleEdit = async (note: Note) => {
    const newTitle = prompt("New title:", note.title);
    const newContent = prompt("New content:", note.content);
    if (newTitle && newContent && note._id) {
      await updateNote(note._id, { title: newTitle, content: newContent });
      refreshNotes();
    }
  };

  return (
    <div className="mt-6 grid gap-4">
      {notes.length === 0 ? (
        <p className="text-gray-500 text-center">No notes found.</p>
      ) : (
        notes.map((note) => (
          <div
            key={note._id}
            className="p-4 border rounded-xl shadow-sm bg-gray-50 hover:shadow-md transition"
          >
            <h3 className="font-bold text-lg mb-1">{note.title}</h3>
            <p className="text-gray-700 mb-2">{note.content}</p>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(note)}
                className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(note._id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default NoteList;
