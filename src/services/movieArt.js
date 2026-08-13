import { posterUrl } from "./posterUrl";

const wikiCache = new Map();

function proxyImage(url, width, id) {
  if (!url) return posterUrl("", id);
  return posterUrl(
    `https://images.weserv.nl/?url=${encodeURIComponent(url)}&w=${width}&fit=cover`,
    id
  );
}

async function fetchWikiArt(wikiPage, id) {
  if (!wikiPage) {
    throw new Error("Missing Wikipedia page");
  }

  if (wikiCache.has(wikiPage)) {
    return wikiCache.get(wikiPage);
  }

  const request = (async () => {
    const response = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiPage)}`,
      { headers: { Accept: "application/json" } }
    );

    if (!response.ok) {
      throw new Error(`Wikipedia summary failed (${response.status})`);
    }

    const data = await response.json();
    const original = data.originalimage?.source;
    const thumb = data.thumbnail?.source;
    const source = original || thumb;

    if (!source) {
      throw new Error("Wikipedia summary had no image");
    }

    return {
      poster: proxyImage(source, 500, id),
      backdrop: proxyImage(original || thumb, 1600, id),
    };
  })();

  wikiCache.set(wikiPage, request);

  try {
    return await request;
  } catch (error) {
    wikiCache.delete(wikiPage);
    throw error;
  }
}

export async function fetchMovieArt(title) {
  const local = {
    poster: posterUrl("", title.id),
    backdrop: posterUrl("", title.id),
  };

  try {
    const live = await fetchWikiArt(title.wikiPage, title.id);
    return {
      poster: posterUrl(live.poster, title.id) || local.poster,
      backdrop: posterUrl(live.backdrop, title.id) || local.backdrop,
    };
  } catch {
    return local;
  }
}

export async function fetchAllMovieArt(titles) {
  const pairs = await Promise.all(
    titles.map(async (title) => {
      try {
        const art = await fetchMovieArt(title);
        return [title.id, art];
      } catch {
        return null;
      }
    })
  );

  return Object.fromEntries(pairs.filter(Boolean));
}
