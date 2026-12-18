import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

function NotFound() {
  return (
    <div className="container not-found">
      <Helmet>
        <title>Page not found | JD'z Hotels</title>
      </Helmet>

      <h1>Page not found</h1>
      <p>This page or hotel does not exist.</p>
      <Link to="/" className="btn">Go to Home</Link>
    </div>
  );
}

export default NotFound;
