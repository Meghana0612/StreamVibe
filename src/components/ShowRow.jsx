
import ShowCard from "./ShowCard";

function ShowRow({
  title,
  shows,
  onShowClick,
  watchlist = [],
  onToggleWatchlist,
  id,
}) {
  return (
    <section className="show-row" id={id}>
      {title && <h2>{title}</h2>}

      <div className="show-list">
        {shows.map((show) => (
          <ShowCard
            key={show.id}
            show={show}
            onShowClick={onShowClick}
            isInWatchlist={watchlist.includes(show.id)}
            onToggleWatchlist={onToggleWatchlist}
          />
        ))}
      </div>
    </section>
  );
}

export default ShowRow;
