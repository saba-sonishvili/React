import { useMedia } from "../context/MediaContext";
import SearchBar from "../components/SearchBar";
import MediaGrid from "../components/MediaGrid";

export default function Movies() {
  const { allMedia, searchQuery, loading } = useMedia();

  if (loading) return <div className="loading">Loading...</div>;

  const isSearching = searchQuery.trim().length > 0;
  const query = searchQuery.toLowerCase();

  const movies = allMedia.filter((m) => m.category === "Movie");
  const filtered = movies.filter((m) =>
    m.title.toLowerCase().includes(query)
  );

  return (
    <div>
      <SearchBar placeholder="Search for movies" />
      {isSearching ? (
        <MediaGrid
          items={filtered}
          title={`Found ${filtered.length} results for '${searchQuery}'`}
        />
      ) : (
        <MediaGrid items={movies} title="Movies" />
      )}
    </div>
  );
}
