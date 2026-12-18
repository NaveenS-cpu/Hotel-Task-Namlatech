import { useSelector } from "react-redux";
import { Link, Navigate, useLocation } from "react-router-dom";
import { selectUser } from "../redux/authSlice";

function ProtectedRoute({ role, children }) {
  const user = useSelector(selectUser);
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (role && user.role !== role) {
    return (
      <div className="container">
        <h1>No access</h1>
        <p className="page-text">
          {role === "admin"
            ? "Only the admin can open this page."
            : "Please log in with a guest account to use this page."}
        </p>
        <Link to="/" className="btn">Go to home</Link>
      </div>
    );
  }

  return children;
}

export default ProtectedRoute;
