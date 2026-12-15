
import ShowCard from "./ShowCard";

function ShowRow({ title, shows }) {
  return (
    <section className="show-row">

      <h2>{title}</h2>

      <div className="show-list">

        {shows.map((show) => (
          <ShowCard
            key={show.id}
            show={show}
          />
        ))}

      </div>

    </section>
  );
}

export default ShowRow;
