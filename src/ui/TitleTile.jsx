import { Bookmark, BookmarkCheck, Star } from "lucide-react";
import PosterImage from "./PosterImage";

function TitleTile({ title, saved, onOpen, onToggleSaved }) {
  return (
    <article className="title-tile">
      <button
        className="tile-poster"
        onClick={() => onOpen(title)}
        aria-label={`Open ${title.title}`}
      >
        <PosterImage title={title} />
        <span className="tile-score">
          <Star size={12} fill="currentColor" />
          {title.rating.toFixed(1)}
        </span>
      </button>
      <button
        className={`tile-save ${saved ? "is-on" : ""}`}
        onClick={(event) => {
          event.stopPropagation();
          onToggleSaved(title);
        }}
        aria-label={saved ? `Remove ${title.title}` : `Save ${title.title}`}
      >
        {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
      </button>
      <div className="tile-copy">
        <h3>{title.title}</h3>
        <p>
          <span>{title.year}</span>
          <span className="tile-genre">{title.genres[0]}</span>
        </p>
      </div>
    </article>
  );
}

export default TitleTile;
