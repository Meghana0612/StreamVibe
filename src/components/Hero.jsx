
function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <p className="tagline">STREAMVIBE ORIGINAL</p>

        <h1>Unlimited Entertainment Awaits</h1>

        <p>
          Discover amazing movies, exciting series
          and your favourite entertainment all in one place.
        </p>

        <div className="hero-buttons">
          <button>▶ Watch Now</button>
          <button className="more-btn">More Info</button>
        </div>

        
        <video controls width="450">
          <source src="/flower.mp4" type="video/mp4" />
            Your browser does not support video.
        </video>


      </div>
    </section>
  );
}

export default Hero;
