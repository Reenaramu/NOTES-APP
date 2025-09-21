import React from "react";
import NoteCard from "../components/NoteCard";

function Trash({ notes, updateNotes }) {
  // Only show notes that are trashed
  const trashedNotes = notes.filter((note) => note.trashed);

  const restoreNote = (noteId) => {
    const updated = notes.map((note) =>
      note.id === noteId ? { ...note, trashed: false } : note
    );
    updateNotes(updated);
  };

  const deletePermanently = (noteId) => {
    const updated = notes.filter((note) => note.id !== noteId);
    updateNotes(updated);
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Trash</h2>
      <div className="grid gap-4 mt-4">
        {trashedNotes.length ? (
          trashedNotes.map((note) => (
            <div key={note.id} className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="font-semibold">{note.title}</h3>
              <p className="text-gray-700">{note.description}</p>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => restoreNote(note.id)}
                  className="text-green-500"
                >
                  Restore
                </button>
                <button
                  onClick={() => deletePermanently(note.id)}
                  className="text-red-500"
                >
                  Delete Permanently
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No notes in trash.</p>
        )}
      </div>
    </div>
  );
}

export default Trash;
