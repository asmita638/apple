import React, { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value); // Call the passed-in function
  };

  return (
    <div style={{ textAlign: "center", margin: "20px" }}>
      <input
        type="text"
        placeholder="🔍 Search for restaurants..."
        value={query}
        onChange={handleChange}
        style={{
          padding: "12px",
          width: "70%",
          borderRadius: "25px",
          border: "1px solid #ccc",
          fontSize: "16px",
          outline: "none",
          boxShadow: "0px 2px 6px rgba(0,0,0,0.1)"
        }}
      />
    </div>
  );
}

export default SearchBar;