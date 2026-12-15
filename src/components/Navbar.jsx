
function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">STREAMVIBE</h2>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#trending">Trending</a>
        <a href="#comedy">Comedy</a>
        <a href="#shows">All Shows</a>
      </div>

      <button className="login-btn">Sign In</button>
    </nav>
  );
}

export default Navbar;
