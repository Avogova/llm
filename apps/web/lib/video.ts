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

// Converts YouTube playlist URLs into an embeddable playlist player URL.
// Supports youtube.com/playlist?list=ID and watch?...&list=ID.
export function getYouTubePlaylistEmbedUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const u = new URL(url.trim());
    const host = u.hostname.replace(/^www\.|^m\./, "");
    if (host !== "youtube.com" && host !== "youtu.be" && host !== "youtube-nocookie.com") {
      return null;
    }
    const listId = u.searchParams.get("list");
    return listId ? `https://www.youtube.com/embed/videoseries?list=${listId}` : null;
  } catch {
    return null;
  }
}
