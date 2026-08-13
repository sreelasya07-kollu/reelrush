import {
  Bookmark,
  Clapperboard,
  Compass,
  Home,
  Moon,
  Sun,
} from "lucide-react";

function SiteHeader({
  view,
  onChangeView,
  isNight,
  onToggleMode,
  savedCount,
}) {
  return (
    <header className="site-header">
      <button
        className="brand-mark"
        onClick={() => onChangeView("browse")}
        aria-label="ReelRush home"
      >
        <Clapperboard size={22} />
        <span>
          REEL<span>RUSH</span>
        </span>
      </button>

      <nav className="header-nav">
        <button
          className={view === "browse" ? "is-active" : ""}
          onClick={() => onChangeView("browse")}
        >
          <Home size={16} />
          Home
        </button>
        <button
          onClick={() => {
            onChangeView("browse");
            window.setTimeout(() => {
              document.getElementById("discover")?.scrollIntoView({
                behavior: "smooth",
              });
            }, 50);
          }}
        >
          <Compass size={16} />
          Discover
        </button>
        <button
          onClick={() => {
            onChangeView("browse");
            window.setTimeout(() => {
              document.getElementById("genres")?.scrollIntoView({
                behavior: "smooth",
              });
            }, 50);
          }}
        >
          Genres
        </button>
        <button
          className={view === "saved" ? "is-active" : ""}
          onClick={() => onChangeView("saved")}
        >
          <Bookmark size={16} />
          Watchlist
          {savedCount > 0 && (
            <em className="count-pill">{savedCount}</em>
          )}
        </button>
        <button
          className="mode-switch"
          onClick={onToggleMode}
          aria-label={isNight ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isNight ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </nav>
    </header>
  );
}

export default SiteHeader;
