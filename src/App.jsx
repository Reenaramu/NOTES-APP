import React, { useState, useEffect } from "react";
import Notes from "./pages/Notes";
import Archive from "./pages/Archive";
import Trash from "./pages/Trash";
import { getNotes, saveNotes } from "./utils/localStorage";

function App() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    setNotes(getNotes());
  }, []);

  const updateNotes = (updatedNotes) => {
    setNotes(updatedNotes);
    saveNotes(updatedNotes);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-4">Notes App</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <Notes notes={notes} updateNotes={updateNotes} />
        <Archive notes={notes} updateNotes={updateNotes} />
        <Trash notes={notes} updateNotes={updateNotes} />
      </div>
    </div>
  );
}

export default App;
