
function ShowCard({ show, onShowClick, isInWatchlist, onToggleWatchlist }) {
  return (
    <div className="show-card">
      <div onClick={() => onShowClick(show)} className="show-card-content">
        <img src={show.poster} alt={show.title} />

        <div className="show-info">
          <h3>{show.title}</h3>
          <p>{show.year} | ⭐ {show.rating}</p>
          <p>{show.genre}</p>
        </div>
      </div>

      <button
        className="watchlist-button"
        onClick={() => onToggleWatchlist(show.id)}
      >
        {isInWatchlist ? "✓ Remove" : "+ Watchlist"}
      </button>
    </div>
  );
}

export default ShowCard;
