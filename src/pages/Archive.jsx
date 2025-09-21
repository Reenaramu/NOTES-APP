import React from "react";
import NoteCard from "../components/NoteCard";

function Archive({ notes, updateNotes }) {
  // Only show notes that are archived and not trashed
  const archivedNotes = notes.filter((note) => note.archived && !note.trashed);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Archive</h2>
      <div className="grid gap-4 mt-4">
        {archivedNotes.length ? (
          archivedNotes.map((note) => (
            <NoteCard key={note.id} note={note} notes={notes} updateNotes={updateNotes} />
          ))
        ) : (
          <p>No archived notes.</p>
        )}
      </div>
    </div>
  );
}

export default Archive;
