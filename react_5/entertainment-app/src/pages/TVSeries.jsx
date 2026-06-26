import { useMedia } from "../context/MediaContext";
import SearchBar from "../components/SearchBar";
import MediaGrid from "../components/MediaGrid";

export default function TVSeries() {
  const { allMedia, searchQuery, loading } = useMedia();

  if (loading) return <div className="loading">Loading...</div>;

  const isSearching = searchQuery.trim().length > 0;
  const query = searchQuery.toLowerCase();

  const tvSeries = allMedia.filter((m) => m.category === "TV Series");
  const filtered = tvSeries.filter((m) =>
    m.title.toLowerCase().includes(query)
  );

  return (
    <div>
      <SearchBar placeholder="Search for TV series" />
      {isSearching ? (
        <MediaGrid
          items={filtered}
          title={`Found ${filtered.length} results for '${searchQuery}'`}
        />
      ) : (
        <MediaGrid items={tvSeries} title="TV Series" />
      )}
    </div>
  );
}
