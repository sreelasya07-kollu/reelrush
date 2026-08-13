import { useMemo, useState } from "react";
import { sortTitles } from "../data/catalog";
import SiteFooter from "../ui/SiteFooter";
import SiteHeader from "../ui/SiteHeader";
import SortBar from "../ui/SortBar";
import TitleGrid from "../ui/TitleGrid";
import TitleSpotlight from "../ui/TitleSpotlight";

function SavedScreen({
  isNight,
  onToggleMode,
  onChangeView,
  saved,
  isSaved,
  onToggleSaved,
  onClearSaved,
}) {
  const [openTitle, setOpenTitle] = useState(null);
  const [sortId, setSortId] = useState("default");
  const sortedSaved = useMemo(
    () => sortTitles(saved, sortId),
    [saved, sortId]
  );

  return (
    <div className="shell">
      <SiteHeader
        view="saved"
        onChangeView={onChangeView}
        isNight={isNight}
        onToggleMode={onToggleMode}
        savedCount={saved.length}
      />

      <main className="saved-main">
        <div className="saved-head">
          <div>
            <p className="kicker">Saved titles</p>
            <h1>My Watchlist</h1>
            <p className="saved-count">
              {saved.length} {saved.length === 1 ? "title" : "titles"} saved
            </p>
          </div>
          {saved.length > 0 && (
            <button className="btn-ghost" onClick={onClearSaved}>
              Clear all
            </button>
          )}
        </div>

        {saved.length === 0 ? (
          <div className="empty-state tall">
            <h3>Your watchlist is empty</h3>
            <p>Save titles from Discover and they will stay here after refresh.</p>
            <button className="btn-primary" onClick={() => onChangeView("browse")}>
              Explore Movies
            </button>
          </div>
        ) : (
          <>
            <SortBar
              active={sortId}
              onSelect={setSortId}
              count={sortedSaved.length}
            />
            <TitleGrid
              titles={sortedSaved}
              isSaved={isSaved}
              onOpen={setOpenTitle}
              onToggleSaved={onToggleSaved}
              emptyText=""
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

export default SavedScreen;
