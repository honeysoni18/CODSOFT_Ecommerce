import React from "react";

const FilterBar = ({ categories, selectedCategory, onCategoryChange }) => {
  return (
    <select
      value={selectedCategory}
      onChange={(e) => onCategoryChange(e.target.value)}
      style={{
        backgroundColor: "#343a40", // dark navbar background
        color: "white",             // text color
        border: "1px solid #495057", // slightly lighter border
        borderRadius: "5px",
        padding: "5px 10px",
        minWidth: "150px",
      }}
    >
      <option value="">All Categories</option>
      {categories.map((cat) => (
        <option key={cat} value={cat}>
          {cat}
        </option>
      ))}
    </select>
  );
};

export default FilterBar;
