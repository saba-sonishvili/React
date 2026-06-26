import { useMedia } from "../context/MediaContext";
import SearchBar from "../components/SearchBar";
import MediaGrid from "../components/MediaGrid";

export default function Bookmarks() {
  const { allMedia, isBookmarked, searchQuery, loading } = useMedia();

  if (loading) return <div className="loading">Loading...</div>;

  const isSearching = searchQuery.trim().length > 0;
  const query = searchQuery.toLowerCase();

  const bookmarked = allMedia.filter((m) => isBookmarked(m.title));
  const filtered = bookmarked.filter((m) =>
    m.title.toLowerCase().includes(query)
  );

  const bookmarkedMovies = (isSearching ? filtered : bookmarked).filter(
    (m) => m.category === "Movie"
  );
  const bookmarkedTV = (isSearching ? filtered : bookmarked).filter(
    (m) => m.category === "TV Series"
  );

  if (bookmarked.length === 0) {
    return (
      <div>
        <SearchBar placeholder="Search bookmarked shows" />
        <p className="empty-state">
          No bookmarks yet. Click the bookmark icon on any title to save it here.
        </p>
      </div>
    );
  }

  return (
    <div>
      <SearchBar placeholder="Search bookmarked shows" />
      {isSearching ? (
        <MediaGrid
          items={filtered}
          title={`Found ${filtered.length} results for '${searchQuery}'`}
        />
      ) : (
        <>
          <MediaGrid items={bookmarkedMovies} title="Bookmarked Movies" />
          <MediaGrid items={bookmarkedTV} title="Bookmarked TV Series" />
        </>
      )}
    </div>
  );
}
