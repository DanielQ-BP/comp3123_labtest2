import React, { useState } from "react";
import "./SearchBar.css";

function SearchBar({ onSearch }) {
  const [input, setInput] = useState("");

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
      setInput("");
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <input
        type="text"
        className="search-input"
        placeholder="Enter city name..."
        value={input}
        onChange={handleInputChange}
        aria-label="Search for a city"
      />
      <button type="submit" className="search-button" aria-label="Search">
        🔍 Search
      </button>
    </form>
  );
}

export default SearchBar;
