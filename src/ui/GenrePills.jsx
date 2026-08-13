import { GENRE_FILTERS } from "../data/catalog";

function GenrePills({ active, onSelect }) {
  return (
    <div className="genre-pills" id="genres">
      {GENRE_FILTERS.map((genre) => (
        <button
          key={genre}
          className={active === genre ? "is-active" : ""}
          onClick={() => onSelect(genre)}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}

export default GenrePills;
