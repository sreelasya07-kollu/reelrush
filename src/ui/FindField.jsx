import { Search, X } from "lucide-react";

function FindField({ value, onChange }) {
  return (
    <label className="find-field">
      <Search size={18} />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search movies, actors, genres..."
        aria-label="Search movies, actors, genres"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
          <X size={16} />
        </button>
      )}
    </label>
  );
}

export default FindField;
