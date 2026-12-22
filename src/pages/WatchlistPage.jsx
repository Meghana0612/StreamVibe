
import { Link } from "react-router-dom";
import ShowRow from "../components/ShowRow";
import { useWatchlist } from "../context/WatchlistContext";

function WatchlistPage() {
  const { watchlist } = useWatchlist();

  return (
    <main className="watchlist-page">
      <Link to="/" className="back-button">
        ← Back to Home
      </Link>

      <h1>My Watchlist</h1>

      <p>
        Your favourite shows, all in one place.
      </p>

      {watchlist.length > 0 ? (
        <ShowRow
          title={`Saved Shows (${watchlist.length})`}
          shows={watchlist}
        />
      ) : (
        <div className="empty-watchlist">
          <h2>Your watchlist is empty!</h2>
          <p>Add your favourite shows to see them here.</p>
          <Link to="/" className="back-button">
            Explore Shows
          </Link>
        </div>
      )}
    </main>
  );
}

export default WatchlistPage;
