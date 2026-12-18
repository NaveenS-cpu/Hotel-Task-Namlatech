import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <p className="logo">JD'z Hotels</p>
      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/hotels">Hotels</Link>
        <Link to="/bookings">My bookings</Link>
        <Link to="/saved">Saved hotels</Link>
      </div>
      <p className="small-text">&copy; 2026 JD'z Hotels. Made for a frontend task.</p>
    </footer>
  );
}

export default Footer;
