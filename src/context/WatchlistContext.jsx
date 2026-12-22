
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const WatchlistContext = createContext();

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem("streamvibe-watchlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [ratings, setRatings] = useState(() => {
    try {
      const saved = localStorage.getItem("streamvibe-ratings");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Save watchlist
  useEffect(() => {
    localStorage.setItem(
      "streamvibe-watchlist",
      JSON.stringify(watchlist)
    );
  }, [watchlist]);

  // Save ratings
  useEffect(() => {
    localStorage.setItem(
      "streamvibe-ratings",
      JSON.stringify(ratings)
    );
  }, [ratings]);

  function addToWatchlist(show) {
    setWatchlist((current) => {
      if (current.some((item) => item.id === show.id)) {
        return current;
      }

      return [...current, show];
    });
  }

  function removeFromWatchlist(showId) {
    setWatchlist((current) =>
      current.filter((show) => show.id !== showId)
    );
  }

  function isInWatchlist(showId) {
    return watchlist.some((show) => show.id === showId);
  }

  // Save a personal rating from 1 to 5
  function setShowRating(showId, rating) {
    setRatings((current) => ({
      ...current,
      [showId]: rating,
    }));
  }

  // Get a show's personal rating
  function getShowRating(showId) {
    return ratings[showId] || 0;
  }

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
        ratings,
        setShowRating,
        getShowRating,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  return useContext(WatchlistContext);
}
