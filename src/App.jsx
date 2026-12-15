
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import shows from "./data/shows";
import "./App.css";

function App() {

  const trendingShows = shows.filter(
    (show) => show.rating >= 8.5
  );

  const comedyShows = shows.filter(
    (show) => show.genre === "Comedy"
  );

  const crimeShows = shows.filter(
    (show) => show.genre === "Crime"
  );

  return (
    <div>

      <Navbar />

      <Hero />

      <main>
        <ShowRow
          title="Trending Now"
          shows={trendingShows}
        />

        <ShowRow
          title="Comedy Shows"
          shows={comedyShows}
        />

        <ShowRow
          title="Crime Shows"
          shows={crimeShows}
        />
      </main>

    </div>
  );
}

export default App;
