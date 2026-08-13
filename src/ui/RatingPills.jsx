import { RATING_FILTERS } from "../data/catalog";

function RatingPills({ active, onSelect }) {
  return (
    <div className="genre-pills rating-pills">
      {RATING_FILTERS.map((option) => (
        <button
          key={option.id}
          className={active === option.id ? "is-active" : ""}
          onClick={() => onSelect(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default RatingPills;
