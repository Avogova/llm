// Converts YouTube page URLs into embeddable player URLs.
// Returns null for non-YouTube URLs (Mux, direct mp4, etc.).
export function getYouTubeEmbedUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const u = new URL(url.trim());
    const host = u.hostname.replace(/^www\.|^m\.|^music\./, "");
    let id: string | null = null;

    if (host === "youtu.be") {
      id = u.pathname.split("/").filter(Boolean)[0] || null;
    } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      if (u.pathname === "/watch") {
        id = u.searchParams.get("v");
      } else {
        const match = u.pathname.match(/^\/(embed|shorts|live|v)\/([A-Za-z0-9_-]+)/);
        if (match) id = match[2];
      }
    }

    return id ? `https://www.youtube.com/embed/${id}` : null;
  } catch {
    return null;
  }
}
