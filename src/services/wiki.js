export async function fetchWikiSummary(page) {
  if (!page) return "";

  const response = await fetch(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(page)}`,
    { headers: { Accept: "application/json" } }
  );

  if (!response.ok) {
    throw new Error("Could not load extra details");
  }

  const data = await response.json();
  return data.extract || "";
}
