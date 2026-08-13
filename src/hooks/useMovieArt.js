import { useCallback, useMemo } from "react";
import { getCatalog } from "../data/catalog";
import { posterUrl } from "../services/posterUrl";

export function useMovieArt() {
  const catalog = useMemo(() => getCatalog(), []);

  const decorate = useCallback(
    (title) => {
      if (!title) return title;
      const original = catalog.find((item) => item.id === title.id) || title;
      const poster = posterUrl(original.poster || title.poster, original.id);
      const backdrop = posterUrl(
        original.backdrop || title.backdrop || poster,
        original.id
      );

      return {
        ...title,
        poster,
        backdrop,
        posterFallback: poster,
        backdropFallback: backdrop,
      };
    },
    [catalog]
  );

  return { catalog: catalog.map(decorate), decorate };
}
