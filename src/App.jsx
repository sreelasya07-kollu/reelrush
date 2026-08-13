import { useMemo, useState } from "react";
import { useColorMode } from "./hooks/useColorMode";
import { useMovieArt } from "./hooks/useMovieArt";
import { useSavedVault } from "./hooks/useSavedVault";
import BrowseScreen from "./screens/BrowseScreen";
import SavedScreen from "./screens/SavedScreen";

function App() {
  const [view, setView] = useState("browse");
  const { isNight, toggleMode } = useColorMode();
  const { saved, isSaved, toggleSaved, clearSaved } = useSavedVault();
  const { catalog, decorate } = useMovieArt();
  const savedWithArt = useMemo(() => saved.map(decorate), [saved, decorate]);

  function changeView(next) {
    setView(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const shared = {
    isNight,
    onToggleMode: toggleMode,
    onChangeView: changeView,
    saved: savedWithArt,
    isSaved,
    onToggleSaved: toggleSaved,
  };

  return (
    <div className={isNight ? "mode-night" : "mode-day"}>
      {view === "browse" ? (
        <BrowseScreen {...shared} catalog={catalog} />
      ) : (
        <SavedScreen
          {...shared}
          saved={savedWithArt}
          onClearSaved={clearSaved}
        />
      )}
    </div>
  );
}

export default App;
