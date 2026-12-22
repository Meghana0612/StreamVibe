
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function ShowPage({ watchlist, onToggleWatchlist }) {
  const { id } = useParams();

  const [show, setShow] = useState(null);
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch show details and cast
  useEffect(() => {
    const controller = new AbortController();

    async function fetchShowDetails() {
      try {
        setLoading(true);
        setError("");
        setShow(null);
        setCast([]);

        const response = await fetch(
          `https://api.tvmaze.com/shows/${id}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Show not found");
        }

        const data = await response.json();
        setShow(data);

        // Fetch cast information
        const castResponse = await fetch(
          `https://api.tvmaze.com/shows/${id}/cast`,
          { signal: controller.signal }
        );

        if (castResponse.ok) {
          const castData = await castResponse.json();
          setCast(castData);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Unable to load show details. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchShowDetails();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <p className="loading-message">Loading show details...</p>;
  }

  if (error || !show) {
    return (
      <div className="show-page">
        <p className="error-message">
          {error || "Show not found."}
        </p>
        <Link to="/">← Back to Home</Link>
      </div>
    );
  }

  const isInWatchlist = watchlist.includes(show.id);

  const summary = show.summary
    ? show.summary.replace(/<[^>]*>/g, "")
    : "No description available.";

  return (
    <div className="show-page">
      <Link to="/" className="back-button">
        ← Back to Home
      </Link>

      <div className="show-details-container">
        <img
          src={
            show.image?.original ||
            show.image?.medium ||
            "https://placehold.co/300x450?text=No+Image"
          }
          alt={show.name}
          className="show-details-poster"
        />

        <div className="show-details-info">
          <h1>{show.name}</h1>

          <p>
            <strong>Genres:</strong>{" "}
            {show.genres?.join(", ") || "Not available"}
          </p>

          <p>
            <strong>Rating:</strong>{" "}
            ⭐ {show.rating?.average ?? "N/A"}
          </p>

          <p>
            <strong>Premiered:</strong>{" "}
            {show.premiered || "Not available"}
          </p>

          <p>
            <strong>Language:</strong>{" "}
            {show.language || "Not available"}
          </p>

          <p className="show-summary">{summary}</p>

          <button
            className="watchlist-button"
            onClick={() => onToggleWatchlist(show.id)}
          >
            {isInWatchlist
              ? "✓ Remove from Watchlist"
              : "+ Add to Watchlist"}
          </button>
        </div>
      </div>

      {/* Cast section */}
      <section className="cast-section">
        <h2>Cast & Characters</h2>

        {cast.length > 0 ? (
          <div className="cast-list">
            {cast.slice(0, 12).map((item) => (
              <div className="cast-card" key={item.person.id}>
                <img
                  src={
                    item.person.image?.medium ||
                    "https://placehold.co/120x150?text=No+Image"
                  }
                  alt={item.person.name}
                />

                <h3>{item.person.name}</h3>

                <p>
                  as {item.character?.name || "Unknown Character"}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p>Cast information is not available.</p>
        )}
      </section>
    </div>
  );
}

export default ShowPage;
