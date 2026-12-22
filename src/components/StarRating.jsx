
import { useWatchlist } from "../context/WatchlistContext";

function StarRating({ showId }) {
  const { getShowRating, setShowRating } = useWatchlist();

  const currentRating = getShowRating(showId);

  return (
    <div className="star-rating">
      <p>Your Rating:</p>

      <div className="stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={star <= currentRating ? "star active" : "star"}
            onClick={() => setShowRating(showId, star)}
            aria-label={`Rate ${star} out of 5 stars`}
            aria-pressed={star === currentRating}
          >
            ★
          </button>
        ))}
      </div>

      <span className="rating-text">
        {currentRating > 0
          ? `${currentRating}/5`
          : "Not rated yet"}
      </span>
    </div>
  );
}

export default StarRating;
