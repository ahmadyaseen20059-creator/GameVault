function Controls({ search, onSearch, sortBy, onSort, view, onView }) {
  return (
    <div className="controls">
      <input
        type="text"
        aria-label="Search games by name"
        placeholder="Search games..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />

      <select aria-label="Sort games" value={sortBy} onChange={(e) => onSort(e.target.value)}>
        <option value="name">Sort by Name</option>
        <option value="rating">Sort by Rating</option>
        <option value="year">Sort by Year</option>
      </select>

      <select aria-label="Show games" value={view} onChange={(e) => onView(e.target.value)}>
        <option value="all">All Games</option>
        <option value="mine">My Games</option>
      </select>
    </div>
  );
}

export default Controls;
