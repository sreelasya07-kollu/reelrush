import { Bookmark, BookmarkCheck, Compass } from "lucide-react";
import { posterUrl } from "../services/posterUrl";
import PosterImage from "./PosterImage";

function SpotlightBanner({ title, saved, onToggleSaved, onExplore }) {
  if (!title) return null;

  const backdrop = posterUrl(
    title.backdrop || title.backdropFallback || title.poster,
    title.id
  );

  return (
    <section
      className="spotlight"
      style={backdrop ? { backgroundImage: `url(${backdrop})` } : undefined}
    >
      <div className="spotlight-veil" />
      <div className="spotlight-layout">
        <div className="spotlight-copy">
          <p className="kicker">Now playing · Featured pick</p>
          <h1>{title.title}</h1>
          <ul className="stat-row">
            <li>{title.rating.toFixed(1)}</li>
            <li>{title.year}</li>
            <li>{title.genres[0]}</li>
            <li>{title.runtime} min</li>
          </ul>
          <p className="spotlight-blurb">{title.description}</p>
          <div className="spotlight-actions">
            <button className="btn-primary" onClick={onExplore}>
              <Compass size={18} />
              Explore Movies
            </button>
            <button
              className={`btn-ghost ${saved ? "is-on" : ""}`}
              onClick={() => onToggleSaved(title)}
            >
              {saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
              {saved ? "In Watchlist" : "Add to Watchlist"}
            </button>
          </div>
        </div>
        <PosterImage className="spotlight-poster" title={title} />
      </div>
    </section>
  );
}

export default SpotlightBanner;
