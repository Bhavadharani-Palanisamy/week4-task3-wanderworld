import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">YOUR JOURNEY BEGINS HERE</span>

          <h1>
            Explore the World,
            <br />
            <span>One Journey at a Time.</span>
          </h1>

          <p>
            Discover beautiful destinations, experience new cultures,
            and create unforgettable memories with WanderWorld.
          </p>

          <div className="hero-buttons">
            <Link to="/destinations" className="primary-btn">
              Explore Destinations →
            </Link>

            <Link to="/about" className="secondary-btn">
              Discover More
            </Link>
          </div>
        </div>
      </section>

      <section className="home-intro">
        <h2>Discover Your Next Adventure</h2>
        <p>
          From peaceful beaches to breathtaking mountains,
          find the perfect destination for your next trip.
        </p>

        <Link to="/destinations" className="primary-btn">
          View All Destinations
        </Link>
      </section>
    </div>
  );
}

export default Home;