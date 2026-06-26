import { useMedia } from "../context/MediaContext";

export default function BookmarkButton({ title }) {
  const { toggleBookmark, isBookmarked } = useMedia();
  const saved = isBookmarked(title);

  return (
    <button
      className={`bookmark-btn ${saved ? "saved" : ""}`}
      onClick={(e) => {
        e.stopPropagation();
        toggleBookmark(title);
      }}
      aria-label={saved ? "Remove bookmark" : "Add bookmark"}
    >
      <svg width="12" height="14" viewBox="0 0 12 14" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M10.61 0c.14 0 .273.028.4.083a1.03 1.03 0 0 1 .657.953v11.928a1.03 1.03 0 0 1-.657.953c-.116.05-.25.074-.4.074-.19 0-.38-.056-.537-.161L6 11.33l-4.073 2.5A.952.952 0 0 1 1.39 14a1.03 1.03 0 0 1-1.04-1.036V1.036C.35.481.81 0 1.39 0h9.22Z"
          fill={saved ? "white" : "none"}
          stroke="white"
          strokeWidth="1.5"
        />
      </svg>
    </button>
  );
}
