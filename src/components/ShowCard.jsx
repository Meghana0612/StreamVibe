
function ShowCard({ show }) {
  return (
    <div className="show-card">

      <img src={show.poster} alt={show.title} />

      <div className="show-info">
        <h3>{show.title}</h3>

        <p>
          {show.year} | ⭐ {show.rating}
        </p>

        <p>{show.genre}</p>
      </div>

    </div>
  );
}

export default ShowCard;
