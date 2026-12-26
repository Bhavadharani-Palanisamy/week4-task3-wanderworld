import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const savedBookings = JSON.parse(
      localStorage.getItem("bookings") || "[]"
    );

    setBookings(savedBookings);
  }, []);

  const cancelBooking = (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    const updatedBookings = bookings.filter(
      (booking) => booking.id !== id
    );

    localStorage.setItem(
      "bookings",
      JSON.stringify(updatedBookings)
    );

    setBookings(updatedBookings);

    alert("Booking cancelled successfully!");
  };

  return (
    <div className="bookings-page">
      <div className="bookings-heading">
        <span>YOUR ADVENTURES</span>
        <h1>My Bookings 🎫</h1>
        <p>Keep track of your upcoming travel plans.</p>
      </div>

      {bookings.length === 0 ? (
        <div className="empty-bookings">
          <div className="empty-icon">✈️</div>

          <h2>No Bookings Yet!</h2>

          <p>
            Your next adventure is waiting.
            Explore destinations and book your dream trip.
          </p>

          <Link to="/destinations" className="primary-btn">
            Explore Destinations →
          </Link>
        </div>
      ) : (
        <div className="booking-list">
          {bookings.map((booking) => (
            <div className="booking-card" key={booking.id}>
              <div className="booking-emoji">
                🌍
              </div>

              <div className="booking-info">
                <h2>{booking.name}</h2>

                <p>
                  Booking Date: {booking.date}
                </p>

                <p>
                  Price: {booking.price}
                </p>
              </div>

              <div className="booking-actions">
                <span className="booking-status confirmed">
                  {booking.status}
                </span>

                <button
                  className="cancel-booking-btn"
                  onClick={() => cancelBooking(booking.id)}
                >
                  Cancel Booking
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBookings;