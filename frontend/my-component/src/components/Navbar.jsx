// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

function Navbar({ query, setQuery, handleSearch }) {
  return (
    <div className="topnav">
      <Link to="/" className="active">Movies Site</Link>
      <div className="search-container">
        <form onSubmit={handleSearch}>
          <input
            type="search"
            placeholder="Search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>
      </div>
    </div>
  );
}

export default Navbar;
