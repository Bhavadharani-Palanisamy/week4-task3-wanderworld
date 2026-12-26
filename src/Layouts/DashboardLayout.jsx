import { NavLink, Outlet, useNavigate } from "react-router-dom";

function DashboardLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");

    if (confirmLogout) {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("userEmail");

      alert("Logged out successfully!");

      navigate("/login", { replace: true });
    }
  };

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <h2>My Travel</h2>

        <NavLink to="/dashboard" end>
          🏠 Overview
        </NavLink>

        <NavLink to="/dashboard/bookings">
          🎫 My Bookings
        </NavLink>

        <button className="logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </aside>

      <div className="dashboard-content">
        <Outlet />
      </div>
    </div>
  );
}

export default DashboardLayout;