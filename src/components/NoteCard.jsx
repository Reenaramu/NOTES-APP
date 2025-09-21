import React from "react";

function NoteCard({ note, notes, updateNotes }) {
  const togglePin = () => {
    const updated = notes.map((n) =>
      n.id === note.id ? { ...n, pinned: !n.pinned } : n
    );
    updateNotes(updated);
  };

  const moveToArchive = () => {
    const updated = notes.map((n) =>
      n.id === note.id ? { ...n, archived: true } : n
    );
    updateNotes(updated);
  };

  const moveToTrash = () => {
    const updated = notes.map((n) =>
      n.id === note.id ? { ...n, trashed: true } : n
    );
    updateNotes(updated);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition relative">
      <h3 className="font-semibold">{note.title}</h3>
      <p className="text-gray-700">{note.description}</p>
      <div className="flex gap-2 mt-2">
        <button onClick={togglePin} className="text-blue-500">Pin</button>
        <button onClick={moveToArchive} className="text-yellow-500">Archive</button>
        <button onClick={moveToTrash} className="text-red-500">Trash</button>
      </div>
    </div>
  );
}

export default NoteCard;
