import React, { useState } from "react";
import NoteCard from "../components/NoteCard";
import SearchBar from "../components/SearchBar";
import TagFilter from "../components/TagFilter";
import AddNote from "../components/AddNote";

function Notes({ notes, updateNotes }) {
  const [search, setSearch] = useState("");
  const [filterTag, setFilterTag] = useState("");

  // Filter active notes (not archived or trashed), apply search & tag filter
  const activeNotes = notes
    .filter(
      (note) =>
        !note.archived &&
        !note.trashed &&
        (note.title.toLowerCase().includes(search.toLowerCase()) ||
          note.description.toLowerCase().includes(search.toLowerCase())) &&
        (filterTag ? note.tags.includes(filterTag) : true)
    )
    // Sort pinned notes on top
    .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Notes</h2>

      {/* Add Note Component */}
      <AddNote notes={notes} updateNotes={updateNotes} />

      {/* Search & Tag Filter */}
      <SearchBar search={search} setSearch={setSearch} />
      <TagFilter notes={notes} filterTag={filterTag} setFilterTag={setFilterTag} />

      {/* Notes List */}
      <div className="grid gap-4 mt-4">
        {activeNotes.length ? (
          activeNotes.map((note) => (
            <NoteCard key={note.id} note={note} notes={notes} updateNotes={updateNotes} />
          ))
        ) : (
          <p>No active notes.</p>
        )}
      </div>
    </div>
  );
}

export default Notes;
