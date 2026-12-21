
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import ShowModal from "./components/ShowModal";
import shows from "./data/shows";
import "./App.css";

function App() {
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedShow, setSelectedShow] = useState(null);
  const [watchlist, setWatchlist] = useState([]);

  // Close modal when Escape key is pressed
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setSelectedShow(null);
      }
    }

    if (selectedShow) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedShow]);

  // Get all available genres
  const genres = [
    "All",
    ...new Set(shows.map((show) => show.genre)),
  ];

  // Filter shows
  const trendingShows = shows.filter(
    (show) => show.rating >= 8.5
  );

  const comedyShows = shows.filter(
    (show) => show.genre === "Comedy"
  );

  const crimeShows = shows.filter(
    (show) => show.genre === "Crime"
  );

  const filteredShows =
    selectedGenre === "All"
      ? shows
      : shows.filter((show) => show.genre === selectedGenre);

  // Get watchlist shows
  const watchlistShows = shows.filter((show) =>
    watchlist.includes(show.id)
  );

  // Add or remove shows from watchlist
  function toggleWatchlist(showId) {
    setWatchlist((currentWatchlist) =>
      currentWatchlist.includes(showId)
        ? currentWatchlist.filter((id) => id !== showId)
        : [...currentWatchlist, showId]
    );
  }

  return (
    <div>
      <Navbar watchlistCount={watchlist.length} />

      {/* Home */}
      <div id="home">
        <Hero />
      </div>

      <main>
        {/* My Watchlist */}
        <section className="watchlist-section" id="watchlist">
          <h2>My Watchlist</h2>

          {watchlistShows.length > 0 ? (
            <ShowRow
              title=""
              shows={watchlistShows}
              onShowClick={setSelectedShow}
              watchlist={watchlist}
              onToggleWatchlist={toggleWatchlist}
            />
          ) : (
            <p className="empty-watchlist">
              Your watchlist is empty. Add your favourite shows!
            </p>
          )}
        </section>

        {/* Genre Filter */}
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

        {/* All Shows */}
        <div id="shows">
          {selectedGenre === "All" ? (
            <>
              <ShowRow
                id="trending"
                title="Trending Now"
                shows={trendingShows}
                onShowClick={setSelectedShow}
                watchlist={watchlist}
                onToggleWatchlist={toggleWatchlist}
              />

              <ShowRow
                id="comedy"
                title="Comedy Shows"
                shows={comedyShows}
                onShowClick={setSelectedShow}
                watchlist={watchlist}
                onToggleWatchlist={toggleWatchlist}
              />

              <ShowRow
                title="Crime Shows"
                shows={crimeShows}
                onShowClick={setSelectedShow}
                watchlist={watchlist}
                onToggleWatchlist={toggleWatchlist}
              />
            </>
          ) : (
            <ShowRow
              title={`${selectedGenre} Shows`}
              shows={filteredShows}
              onShowClick={setSelectedShow}
              watchlist={watchlist}
              onToggleWatchlist={toggleWatchlist}
            />
          )}
        </div>

        {/* Show Details Modal */}
        <ShowModal
          show={selectedShow}
          onClose={() => setSelectedShow(null)}
          isInWatchlist={
            selectedShow
              ? watchlist.includes(selectedShow.id)
              : false
          }
          onToggleWatchlist={toggleWatchlist}
        />
      </main>
    </div>
  );
}

export default App;
