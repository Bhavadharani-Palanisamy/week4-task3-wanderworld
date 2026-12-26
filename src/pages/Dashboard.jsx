import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  const [bookingCount, setBookingCount] = useState(0);

  useEffect(() => {
    const updateBookingCount = () => {
      const savedBookings = JSON.parse(
        localStorage.getItem("bookings") || "[]"
      );

      setBookingCount(savedBookings.length);
    };

    updateBookingCount();

    window.addEventListener("focus", updateBookingCount);

    return () => {
      window.removeEventListener("focus", updateBookingCount);
    };
  }, []);

  return (
    <div className="dashboard-overview">
      <div className="dashboard-welcome">
        <span>YOUR TRAVEL SPACE</span>
        <h1>Welcome to Your Dashboard! ✈️</h1>
        <p>Manage your travel plans and explore new adventures.</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h2>🌍</h2>
          <h3>06</h3>
          <p>Destinations Available</p>
        </div>

        <div className="stat-card">
          <h2>🎫</h2>
          <h3>{String(bookingCount).padStart(2, "0")}</h3>
          <p>My Bookings</p>
        </div>

        <div className="stat-card">
          <h2>⭐</h2>
          <h3>05</h3>
          <p>Saved Favorites</p>
        </div>
      </div>

      <div className="dashboard-action">
        <h2>Ready for your next adventure?</h2>
        <p>Discover amazing destinations around the world.</p>

        <Link to="/destinations" className="primary-btn">
          Explore Destinations →
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;