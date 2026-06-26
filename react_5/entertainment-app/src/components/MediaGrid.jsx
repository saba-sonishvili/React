import MediaCard from "./MediaCard";

export default function MediaGrid({ items, title }) {
  if (!items.length) return null;

  return (
    <section className="media-grid-section">
      {title && <h2 className="media-grid-section__heading">{title}</h2>}
      <div className="media-grid">
        {items.map((item) => (
          <MediaCard key={item.title} item={item} size="medium" />
        ))}
      </div>
    </section>
  );
}
