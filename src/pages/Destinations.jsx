import { Link } from "react-router-dom";

const destinations = [
  {
    id: 1,
    name: "Bali, Indonesia",
    category: "Beach Paradise",
    price: "₹46,300",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
    description: "Discover tropical beaches and peaceful temples."
  },
  {
    id: 2,
    name: "Swiss Alps, Switzerland",
    category: "Mountain Escape",
    price: "₹83,500",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800",
    description: "Experience breathtaking mountains and snowy views."
  },
  {
    id: 3,
    name: "Paris, France",
    category: "Romantic Getaway",
    price: "₹64,900",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    description: "Explore the beautiful streets of the City of Love."
  },
  {
    id: 4,
    name: "Maldives",
    category: "Luxury Retreat",
    price: "₹92,800",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800",
    description: "Relax in crystal-clear waters and luxury villas."
  },
  {
    id: 5,
    name: "Tokyo, Japan",
    category: "City Adventure",
    price: "₹74,200",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800",
    description: "Experience modern technology and traditional culture."
  },
  {
    id: 6,
    name: "Santorini, Greece",
    category: "Island Escape",
    price: "₹78,800",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800",
    description: "Enjoy stunning sunsets and beautiful white buildings."
  }
];

function Destinations() {
  return (
    <div className="destinations-page">
      <section className="destination-heading">
        <span>EXPLORE THE WORLD</span>
        <h1>Find Your Perfect Destination</h1>
        <p>Discover amazing places and plan your next adventure.</p>
      </section>

      <section className="destination-grid">
        {destinations.map((place) => (
          <div className="destination-card" key={place.id}>
            <img src={place.image} alt={place.name} />

            <div className="destination-info">
              <span>{place.category}</span>

              <h2>{place.name}</h2>

              <p>{place.description}</p>

              <div className="destination-bottom">
                <h3>From {place.price}</h3>

                <Link
                  to={`/destinations/${place.id}`}
                  className="details-btn"
                >
                  Explore →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Destinations;