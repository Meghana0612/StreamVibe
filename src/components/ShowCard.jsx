
import { Link } from "react-router-dom";

function ShowCard({ show, isInWatchlist, onToggleWatchlist }) {
  return (
    <div className="show-card">
      <Link
        to={`/show/${show.id}`}
        className="show-card-content"
      >
        <img
          src={
            show.image?.medium ||
            "https://placehold.co/210x295?text=No+Image"
          }
          alt={show.name}
        />

        <div className="show-info">
          <h3>{show.name}</h3>

          <p>
            {show.premiered
              ? show.premiered.substring(0, 4)
              : "Year unavailable"}
            {" | "}
            ⭐ {show.rating?.average ?? "N/A"}
          </p>

          <p>
            {show.genres?.length
              ? show.genres.join(", ")
              : "Genre unavailable"}
          </p>
        </div>
      </Link>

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
