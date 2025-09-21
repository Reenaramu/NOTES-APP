import React, { useState } from "react";

function AddNote({ notes, updateNotes }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");

  const handleAddNote = () => {
    if (!title.trim() && !description.trim()) return;

    const newNote = {
      id: Date.now(), // simple unique id
      title,
      description,
      tags: tags.split(",").map((tag) => tag.trim()).filter(Boolean),
      pinned: false,
      archived: false,
      trashed: false,
    };

    const updatedNotes = [newNote, ...notes];
    updateNotes(updatedNotes);

    // Clear input fields
    setTitle("");
    setDescription("");
    setTags("");
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow mb-4">
      <h3 className="font-semibold mb-2">Add New Note</h3>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-2 border rounded mb-2"
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full p-2 border rounded mb-2"
      />
      <input
        type="text"
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        className="w-full p-2 border rounded mb-2"
      />
      <button
        onClick={handleAddNote}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
      >
        Add Note
      </button>
    </div>
  );
}

export default AddNote;
