import { useMemo, useState } from "react";
import {
  byGenre,
  byRating,
  getFeaturedTitle,
  getFreshReleases,
  getTopRated,
  getTrending,
  matchQuery,
  sortTitles,
} from "../data/catalog";
import FindField from "../ui/FindField";
import GenrePills from "../ui/GenrePills";
import RatingPills from "../ui/RatingPills";
import SiteFooter from "../ui/SiteFooter";
import SiteHeader from "../ui/SiteHeader";
import SortBar from "../ui/SortBar";
import SpotlightBanner from "../ui/SpotlightBanner";
import TitleGrid from "../ui/TitleGrid";
import TitleRail from "../ui/TitleRail";
import TitleSpotlight from "../ui/TitleSpotlight";

function BrowseScreen({
  isNight,
  onToggleMode,
  onChangeView,
  saved,
  isSaved,
  onToggleSaved,
  catalog = [],
}) {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");
  const [minRating, setMinRating] = useState("all");
  const [sortId, setSortId] = useState("default");
  const [openTitle, setOpenTitle] = useState(null);

  const featured = getFeaturedTitle(catalog);

  const filtered = useMemo(() => {
    const matches = catalog.filter((title) => {
      const matchesSearch = matchQuery(title, query);
      const matchesGenre = query.trim() ? true : byGenre(title, genre);
      const matchesRating = byRating(title, minRating);
      return matchesSearch && matchesGenre && matchesRating;
    });
    return sortTitles(matches, sortId);
  }, [catalog, query, genre, minRating, sortId]);

  const searching = query.trim().length > 0;

  function jumpToCatalog() {
    document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="shell">
      <SiteHeader
        view="browse"
        onChangeView={onChangeView}
        isNight={isNight}
        onToggleMode={onToggleMode}
        savedCount={saved.length}
      />

      <SpotlightBanner
        title={featured}
        saved={isSaved(featured.id)}
        onToggleSaved={onToggleSaved}
        onExplore={jumpToCatalog}
      />

      <div className="find-wrap">
        <FindField value={query} onChange={setQuery} />
      </div>

      <main className="browse-main" id="discover">
        {searching ? (
          <section>
            <div className="rail-head">
              <p className="kicker">Search</p>
              <h2>Results for “{query.trim()}”</h2>
            </div>
            <RatingPills active={minRating} onSelect={setMinRating} />
            <SortBar active={sortId} onSelect={setSortId} count={filtered.length} />
            <TitleGrid
              titles={filtered}
              isSaved={isSaved}
              onOpen={setOpenTitle}
              onToggleSaved={onToggleSaved}
              emptyText="Try another title, actor, genre, or rating."
            />
          </section>
        ) : (
          <>
            <TitleRail
              kicker="This week"
              heading="Trending Now"
              titles={getTrending(catalog)}
              isSaved={isSaved}
              onOpen={setOpenTitle}
              onToggleSaved={onToggleSaved}
            />
            <TitleRail
              kicker="Highest scores"
              heading="Top Rated"
              titles={getTopRated(catalog)}
              isSaved={isSaved}
              onOpen={setOpenTitle}
              onToggleSaved={onToggleSaved}
            />
            <TitleRail
              kicker="Just in"
              heading="New Releases"
              titles={getFreshReleases(catalog)}
              isSaved={isSaved}
              onOpen={setOpenTitle}
              onToggleSaved={onToggleSaved}
            />

            <section className="genre-block">
              <div className="rail-head">
                <p className="kicker">Browse</p>
                <h2>Explore by Genre</h2>
              </div>
              <GenrePills active={genre} onSelect={setGenre} />
              <RatingPills active={minRating} onSelect={setMinRating} />
              <SortBar active={sortId} onSelect={setSortId} count={filtered.length} />
              <TitleGrid
                titles={filtered}
                isSaved={isSaved}
                onOpen={setOpenTitle}
                onToggleSaved={onToggleSaved}
                emptyText="No titles match this genre and rating."
              />
            </section>

            <TitleRail
              kicker="Your reel"
              heading="My Watchlist"
              titles={saved}
              isSaved={isSaved}
              onOpen={setOpenTitle}
              onToggleSaved={onToggleSaved}
            />
          </>
        )}
      </main>

      <SiteFooter onChangeView={onChangeView} />

      {openTitle && (
        <TitleSpotlight
          key={openTitle.id}
          title={openTitle}
          saved={isSaved(openTitle.id)}
          onClose={() => setOpenTitle(null)}
          onToggleSaved={onToggleSaved}
        />
      )}
    </div>
  );
}

export default BrowseScreen;
