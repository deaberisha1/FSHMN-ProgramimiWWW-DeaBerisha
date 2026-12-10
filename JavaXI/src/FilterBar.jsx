import React from "react";

export default function FilterBar({ search, onSearchChange }) {
  return (
    <div className="controls">
      <input
        type="text"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Kërko aktivitete…"
      />
    </div>
  );
}
