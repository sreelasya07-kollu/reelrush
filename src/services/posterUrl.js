export const FALLBACK_POSTER = "/posters/fallback.svg";

const BROKEN_HOSTS =
  /image\.tmdb\.org|themoviedb\.org|upload\.wikimedia\.org/i;

export function localPoster(id) {
  if (!id) return FALLBACK_POSTER;
  return `/posters/${id}.svg`;
}

export function posterUrl(path, id) {
  const local = localPoster(id);
  if (path == null || path === false) return local;

  const trimmed = String(path).trim();
  if (!trimmed) return local;

  if (/^https?:\/\//i.test(trimmed)) {
    if (BROKEN_HOSTS.test(trimmed)) return local;
    return trimmed;
  }

  if (trimmed.startsWith("//")) {
    const absolute = `https:${trimmed}`;
    if (BROKEN_HOSTS.test(absolute)) return local;
    return absolute;
  }

  if (trimmed.startsWith("/")) return trimmed;

  return `/${trimmed}`;
}
