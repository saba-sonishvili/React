import BookmarkButton from "./BookmarkButton";

const TVIcon = () => (
  <svg width="12" height="12" viewBox="0 0 20 20" fill="currentColor">
    <path d="M18 3H2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM7 15H4v-2h3v2Zm9 0H9v-2h7v2Zm0-4H4V5h12v6Z" />
  </svg>
);

const MovieIcon = () => (
  <svg width="12" height="12" viewBox="0 0 20 20" fill="currentColor">
    <path d="M16.956 0H3.044A3.044 3.044 0 0 0 0 3.044v13.912A3.044 3.044 0 0 0 3.044 20h13.912A3.044 3.044 0 0 0 20 16.956V3.044A3.044 3.044 0 0 0 16.956 0ZM4 9H2V7h2v2Zm-2 2h2v2H2v-2Zm16-2h-2V7h2v2Zm-2 2h2v2h-2v-2ZM10 8a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />
  </svg>
);

export default function MediaCard({ item, size = "medium" }) {
  const imgSrc =
    size === "small"
      ? item.thumbnail.regular.small
      : size === "large"
      ? item.thumbnail.regular.large
      : item.thumbnail.regular.medium;

  return (
    <div className={`media-card media-card--${size}`}>
      <div className="media-card__thumb">
        <img src={imgSrc} alt={item.title} loading="lazy" />
        <BookmarkButton title={item.title} />
      </div>
      <div className="media-card__info">
        <span className="media-card__meta">
          <span>{item.year}</span>
          <span className="dot">·</span>
          <span className="media-card__icon">
            {item.category === "TV Series" ? <TVIcon /> : <MovieIcon />}
            {item.category}
          </span>
          <span className="dot">·</span>
          <span>{item.rating}</span>
        </span>
        <h3 className="media-card__title">{item.title}</h3>
      </div>
    </div>
  );
}
