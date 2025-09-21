export default function TagFilter({ notes, filterTag, setFilterTag }) {
  const tags = [...new Set(notes.flatMap((note) => note.tags || []))];

  return (
    <select
      value={filterTag}
      onChange={(e) => setFilterTag(e.target.value)}
      className="mt-2 p-2 border rounded"
    >
      <option value="">All Tags</option>
      {tags.map((tag) => (
        <option key={tag} value={tag}>{tag}</option>
      ))}
    </select>
  );
}
