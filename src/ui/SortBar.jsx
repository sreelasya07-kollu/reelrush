import { ArrowDownAZ, Calendar, Sparkles, Star } from "lucide-react";
import { SORT_OPTIONS } from "../data/catalog";

const ICONS = {
  default: Sparkles,
  "rating-desc": Star,
  "rating-asc": Star,
  "year-desc": Calendar,
  "title-asc": ArrowDownAZ,
};

function SortBar({ active, onSelect, count }) {
  return (
    <div className="sort-row">
      <p className="sort-count">
        {count} {count === 1 ? "movie" : "movies"}
      </p>
      <div className="sort-bar" role="group" aria-label="Sort movies">
        <span className="sort-label">Sort</span>
        {SORT_OPTIONS.map((option) => {
          const Icon = ICONS[option.id];
          return (
            <button
              key={option.id}
              className={active === option.id ? "is-active" : ""}
              onClick={() => onSelect(option.id)}
            >
              <Icon
                size={14}
                fill={
                  option.id.startsWith("rating") && active === option.id
                    ? "currentColor"
                    : "none"
                }
              />
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default SortBar;
