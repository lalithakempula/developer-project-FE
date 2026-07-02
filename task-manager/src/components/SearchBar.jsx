function SearchBar({ value, onChange }) {
  return (
    <label className="search-box">
      <span aria-hidden="true">?</span>
      <input
        type="search"
        placeholder="Search tasks..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

export default SearchBar;
