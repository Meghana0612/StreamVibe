
import { Link } from "react-router-dom";

function Navbar({ watchlistCount = 0 }) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        STREAMVIBE
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/#trending">Trending</Link>

        <Link to="/#shows">Comedy</Link>

        <Link to="/#shows">All Shows</Link>

        <Link to="/watchlist" className="watchlist-link">
          My Watchlist
          <span className="watchlist-count">
            {watchlistCount}
          </span>
        </Link>
      </div>

      <button className="login-btn">Sign In</button>
    </nav>
  );
}

export default Navbar;
