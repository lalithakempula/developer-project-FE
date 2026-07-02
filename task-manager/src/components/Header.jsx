import { Link, NavLink } from "react-router-dom";
import FilterDropdown from "./FilterDropdown.jsx";
import SearchBar from "./SearchBar.jsx";

function Header({
  searchTerm,
  onSearchChange,
  filter,
  onFilterChange,
  darkMode,
  onToggleTheme,
  onLogout
}) {
  return (
    <header className="topbar">
      <Link className="brand" to="/dashboard" aria-label="Task Manager dashboard">
        <span className="brand-icon">OK</span>
        <span>Task Manager</span>
      </Link>

      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/tasks">Tasks</NavLink>
        <NavLink to="/add-task">Add Task</NavLink>
      </nav>

      <div className="topbar-tools">
        <SearchBar value={searchTerm} onChange={onSearchChange} />
        <FilterDropdown value={filter} onChange={onFilterChange} />
        <button className="icon-button" type="button" onClick={onToggleTheme} aria-label="Toggle theme">
          {darkMode ? "LT" : "DK"}
        </button>
        <button className="logout-button" type="button" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;
