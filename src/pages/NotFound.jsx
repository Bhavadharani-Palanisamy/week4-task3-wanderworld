import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Oops! Page Not Found</h2>

      <p>
        Looks like this destination doesn't exist.
        Let's get you back on track!
      </p>

      <Link to="/" className="primary-btn">
        Back to Home →
      </Link>
    </div>
  );
}

export default NotFound;