function FilterDropdown({ value, onChange }) {
  return (
    <select
      className="filter-select"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label="Filter tasks"
    >
      <option value="all">Filter: All</option>
      <option value="completed">Completed Tasks</option>
      <option value="pending">Pending Tasks</option>
    </select>
  );
}

export default FilterDropdown;
