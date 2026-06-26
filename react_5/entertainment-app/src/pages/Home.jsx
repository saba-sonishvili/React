import { useMedia } from "../context/MediaContext";
import SearchBar from "../components/SearchBar";
import MediaGrid from "../components/MediaGrid";

export default function Home() {
  const { allMedia, searchQuery, loading } = useMedia();

  if (loading) return <div className="loading">Loading...</div>;

  const isSearching = searchQuery.trim().length > 0;
  const query = searchQuery.toLowerCase();

  const filtered = allMedia.filter((m) =>
    m.title.toLowerCase().includes(query)
  );
  const movies = allMedia.filter((m) => m.category === "Movie");
  const tvSeries = allMedia.filter((m) => m.category === "TV Series");

  return (
    <div>
      <SearchBar placeholder="Search for movies or TV series" />
      {isSearching ? (
        <MediaGrid
          items={filtered}
          title={`Found ${filtered.length} results for '${searchQuery}'`}
        />
      ) : (
        <>
          <MediaGrid items={movies} title="Movies" />
          <MediaGrid items={tvSeries} title="TV Series" />
        </>
      )}
    </div>
  );
}
