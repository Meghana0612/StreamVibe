
function ShowModal({
  show,
  onClose,
  isInWatchlist,
  onToggleWatchlist,
}) {
  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="show-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        <img
          src={show.poster}
          alt={show.title}
          className="modal-poster"
        />

        <div className="modal-details">
          <h2>{show.title}</h2>

          <p><strong>Genre:</strong> {show.genre}</p>
          <p><strong>Year:</strong> {show.year}</p>
          <p><strong>Rating:</strong> ⭐ {show.rating}</p>

          <p>
            {show.description ||
              "Explore this exciting show on StreamVibe."}
          </p>

          <button
            className="watchlist-button"
            onClick={() => onToggleWatchlist(show.id)}
          >
            {isInWatchlist
              ? "✓ Remove from Watchlist"
              : "+ Add to Watchlist"}
          </button>

          <button className="modal-close-button" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShowModal;
