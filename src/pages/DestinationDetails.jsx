import { Link, useParams, useNavigate, useLocation } from "react-router-dom";

const destinations = [
  {
    id: "1",
    name: "Bali, Indonesia",
    category: "Beach Paradise",
    price: "₹46,300",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200",
    description: "Discover tropical beaches, beautiful temples, green rice terraces and unforgettable island experiences."
  },
  {
    id: "2",
    name: "Swiss Alps, Switzerland",
    category: "Mountain Escape",
    price: "₹83,500",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200",
    description: "Experience breathtaking mountains, beautiful landscapes and peaceful alpine villages."
  },
  {
    id: "3",
    name: "Paris, France",
    category: "Romantic Getaway",
    price: "₹64,900",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200",
    description: "Explore beautiful streets, famous landmarks, cafes and the romantic atmosphere of Paris."
  },
  {
    id: "4",
    name: "Maldives",
    category: "Luxury Retreat",
    price: "₹92,800",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200",
    description: "Relax in crystal-clear waters, enjoy tropical beaches and discover beautiful island resorts."
  },
  {
    id: "5",
    name: "Tokyo, Japan",
    category: "City Adventure",
    price: "₹74,200",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200",
    description: "Discover modern technology, traditional temples, delicious food and exciting city life."
  },
  {
    id: "6",
    name: "Santorini, Greece",
    category: "Island Escape",
    price: "₹78,800",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200",
    description: "Enjoy beautiful white buildings, blue ocean views and unforgettable Mediterranean sunsets."
  }
];

function DestinationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const destination = destinations.find(
    (place) => place.id === id
  );

  const handleBooking = () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

    if (!isLoggedIn) {
      navigate("/login", {
        state: { from: location.pathname }
      });
      return;
    }

    const existingBookings = JSON.parse(
      localStorage.getItem("bookings") || "[]"
    );

    const alreadyBooked = existingBookings.some(
      (booking) => booking.id === destination.id
    );

    if (alreadyBooked) {
      alert("You have already booked this destination!");
      navigate("/dashboard/bookings");
      return;
    }

    const newBooking = {
      ...destination,
      date: new Date().toLocaleDateString("en-IN"),
      status: "Confirmed"
    };

    const updatedBookings = [
      ...existingBookings,
      newBooking
    ];

    localStorage.setItem(
      "bookings",
      JSON.stringify(updatedBookings)
    );

    alert("Your trip has been booked successfully! 🎉");

    navigate("/dashboard/bookings");
  };

  if (!destination) {
    return (
      <div className="not-found">
        <h1>Destination Not Found</h1>
        <Link to="/destinations" className="primary-btn">
          Back to Destinations
        </Link>
      </div>
    );
  }

  return (
    <div className="details-page">
      <img
        src={destination.image}
        alt={destination.name}
        className="details-image"
      />

      <div className="details-content">
        <span>{destination.category}</span>

        <h1>{destination.name}</h1>

        <p>{destination.description}</p>

        <h2>Starting from {destination.price}</h2>

        <button
          onClick={handleBooking}
          className="primary-btn"
        >
          Book Your Trip →
        </button>

        <br />

        <Link to="/destinations" className="back-link">
          ← Back to Destinations
        </Link>
      </div>
    </div>
  );
}

export default DestinationDetails;