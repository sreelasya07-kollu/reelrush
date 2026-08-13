import { useEffect, useState } from "react";
import { Bookmark, BookmarkCheck, Clock, Play, Star, X } from "lucide-react";
import { posterUrl } from "../services/posterUrl";
import { fetchWikiSummary } from "../services/wiki";
import PosterImage from "./PosterImage";

function TitleSpotlight({ title, saved, onClose, onToggleSaved }) {
  const [wikiExtract, setWikiExtract] = useState("");
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    let ignore = false;

    if (!title?.wikiPage) return undefined;

    fetchWikiSummary(title.wikiPage)
      .then((extract) => {
        if (!ignore) setWikiExtract(extract);
      })
      .catch(() => {
        if (!ignore) setWikiExtract("");
      });

    return () => {
      ignore = true;
    };
  }, [title]);

  if (!title) return null;

  const backdrop = posterUrl(
    title.backdrop || title.backdropFallback || title.poster,
    title.id
  );

  return (
    <div className="sheet-scrim" onClick={onClose} role="presentation">
      <div
        className="title-sheet"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
      >
        <button className="sheet-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>
        <div
          className="sheet-hero"
          style={backdrop ? { backgroundImage: `url(${backdrop})` } : undefined}
        />
        <div className="sheet-body">
          <PosterImage className="sheet-poster" title={title} />
          <div className="sheet-meta">
            <h2 id="sheet-title">{title.title}</h2>
            <ul className="stat-row">
              <li>
                <Star size={14} fill="currentColor" />
                {title.rating.toFixed(1)}
              </li>
              <li>{title.year}</li>
              <li>{title.genres.join(" · ")}</li>
              <li>
                <Clock size={14} />
                {title.runtime} min
              </li>
            </ul>
            <p>{title.description}</p>
            {wikiExtract && wikiExtract !== title.description && (
              <p className="wiki-extract">{wikiExtract}</p>
            )}
            <p className="cast-line">Starring {title.cast.join(", ")}</p>
            <div className="spotlight-actions">
              {title.trailer && (
                <button
                  className="btn-primary"
                  onClick={() => setShowTrailer((open) => !open)}
                >
                  <Play size={18} />
                  {showTrailer ? "Hide Trailer" : "Watch Trailer"}
                </button>
              )}
              <button
                className={`btn-ghost ${saved ? "is-on" : ""}`}
                onClick={() => onToggleSaved(title)}
              >
                {saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
                {saved ? "Remove Watchlist" : "Add to Watchlist"}
              </button>
            </div>
          </div>
        </div>
        {showTrailer && title.trailer && (
          <div className="trailer-frame">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${title.trailer}?rel=0`}
              title={`${title.title} trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default TitleSpotlight;
