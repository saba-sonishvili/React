import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const MediaContext = createContext();

const API_URL =
  "https://raw.githubusercontent.com/lomsadze123/movie-api/refs/heads/main/data.json";
const STORAGE_KEY = "entertainment_bookmarks";

export function MediaProvider({ children }) {
  const [allMedia, setAllMedia] = useState([]);
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
    } catch {
      return [];
    }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    axios
      .get(API_URL)
      .then((res) => {
        setAllMedia(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
  }, [bookmarks]);

  const toggleBookmark = (title) => {
    setBookmarks((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const isBookmarked = (title) => bookmarks.includes(title);

  return (
    <MediaContext.Provider
      value={{
        allMedia,
        loading,
        error,
        toggleBookmark,
        isBookmarked,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </MediaContext.Provider>
  );
}

export function useMedia() {
  return useContext(MediaContext);
}
