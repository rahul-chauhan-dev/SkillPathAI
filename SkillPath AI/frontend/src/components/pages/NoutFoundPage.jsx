import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2 className="not-found-container">Page Not Found</h2>
      <p>The page you're looking for doesn't exist or has been moved. Let's get you back on track!</p>
      <Link to="/" className="btn-btn-primary">Back to Home</Link>
    </div>
  );
}

export default NotFoundPage;