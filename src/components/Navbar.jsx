
function Navbar({ watchlistCount = 0 }) {
  return (
    <nav className="navbar">
      <a href="/" className="logo">
        STREAMVIBE
      </a>

      <div className="nav-links">
        <a href="/">Home</a>

        <a href="/#trending">Trending</a>

        <a href="/#shows">Comedy</a>

        <a href="/#shows">All Shows</a>

        <a href="/#watchlist" className="watchlist-link">
          My Watchlist
          <span className="watchlist-count">
            {watchlistCount}
          </span>
        </a>
      </div>

      <button className="login-btn">Sign In</button>
    </nav>
  );
}

export default Navbar;
