
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import ShowPage from "./pages/ShowPage";

import "./App.css";

// Homepage component
function HomePage({ watchlist, onToggleWatchlist }) {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");

  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState("");

  // Fetch all shows
  useEffect(() => {
    const controller = new AbortController();

    async function fetchShows() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://api.tvmaze.com/shows",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to fetch shows");
        }

        const data = await response.json();
        setShows(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Something went wrong while loading shows.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchShows();

    return () => controller.abort();
  }, []);

  // Search shows
  async function handleSearch(event) {
    event.preventDefault();

    const term = searchTerm.trim();

    if (!term) {
      setSearchResults(null);
      setSearchError("");
      return;
    }

    try {
      setSearchLoading(true);
      setSearchError("");

      const response = await fetch(
        `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(term)}`
      );

      if (!response.ok) {
        throw new Error("Search failed");
      }

      const data = await response.json();
      setSearchResults(data.map((item) => item.show));
    } catch (err) {
      setSearchError("Unable to search shows. Please try again.");
    } finally {
      setSearchLoading(false);
    }
  }

  const genres = [
    "All",
    ...new Set(shows.flatMap((show) => show.genres || [])),
  ];

  const filteredShows =
    selectedGenre === "All"
      ? shows
      : shows.filter((show) =>
          (show.genres || []).includes(selectedGenre)
        );

  const watchlistShows = shows.filter((show) =>
    watchlist.includes(show.id)
  );

  return (
    <>
      <div id="home">
        <Hero />
      </div>

      <main>
        <section className="watchlist-section" id="watchlist">
          <h2>My Watchlist</h2>

          {watchlistShows.length > 0 ? (
            <ShowRow
              title=""
              shows={watchlistShows}
              watchlist={watchlist}
              onToggleWatchlist={onToggleWatchlist}
            />
          ) : (
            <p className="empty-watchlist">
              Your watchlist is empty. Add your favourite shows!
            </p>
          )}
        </section>

        {loading && (
          <p className="loading-message">Loading shows...</p>
        )}

        {error && (
          <p className="error-message">{error}</p>
        )}

        {!loading && !error && (
          <>
            <section className="search-section">
              <h2>Search Your Favourite Shows</h2>

              <form onSubmit={handleSearch}>
                <input
                  type="text"
                  placeholder="Search shows..."
                  value={searchTerm}
                  onChange={(event) =>
                    setSearchTerm(event.target.value)
                  }
                />

                <button type="submit">Search</button>

                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm("");
                    setSearchResults(null);
                    setSearchError("");
                  }}
                >
                  Clear
                </button>
              </form>
            </section>

            {searchLoading && (
              <p className="loading-message">Searching shows...</p>
            )}

            {searchError && (
              <p className="error-message">{searchError}</p>
            )}

            {searchResults !== null && !searchLoading && (
              <section>
                <ShowRow
                  title={`Search Results for "${searchTerm}"`}
                  shows={searchResults}
                  watchlist={watchlist}
                  onToggleWatchlist={onToggleWatchlist}
                />

                {searchResults.length === 0 && (
                  <p>No shows found. Try another search.</p>
                )}
              </section>
            )}

            {searchResults === null && (
              <>
                <section className="genre-filter">
                  <h2>Explore by Genre</h2>

                  <div className="genre-buttons">
                    {genres.map((genre) => (
                      <button
                        key={genre}
                        className={
                          selectedGenre === genre ? "active" : ""
                        }
                        onClick={() => setSelectedGenre(genre)}
                      >
                        {genre}
                      </button>
                    ))}
                  </div>
                </section>

                <div id="shows">
                  <ShowRow
                    id="trending"
                    title="Popular Shows"
                    shows={[...filteredShows]
                      .sort(
                        (a, b) =>
                          (b.rating?.average || 0) -
                          (a.rating?.average || 0)
                      )
                      .slice(0, 20)}
                    watchlist={watchlist}
                    onToggleWatchlist={onToggleWatchlist}
                  />

                  {filteredShows.length === 0 && (
                    <p>No shows found in this genre.</p>
                  )}
                </div>
              </>
            )}
          </>
        )}
      </main>
    </>
  );
}

// Main application
function App() {
  const [watchlist, setWatchlist] = useState([]);

  function toggleWatchlist(showId) {
    setWatchlist((currentWatchlist) =>
      currentWatchlist.includes(showId)
        ? currentWatchlist.filter((id) => id !== showId)
        : [...currentWatchlist, showId]
    );
  }

  return (
    <>
      <Navbar watchlistCount={watchlist.length} />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              watchlist={watchlist}
              onToggleWatchlist={toggleWatchlist}
            />
          }
        />

        <Route
          path="/show/:id"
          element={
            <ShowPage
              watchlist={watchlist}
              onToggleWatchlist={toggleWatchlist}
            />
          }
        />
      </Routes>
    </>
  );
}

export default App;
