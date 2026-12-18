import { useState } from "react";
import { useSelector } from "react-redux";
import { Link, NavLink } from "react-router-dom";
import { selectUser } from "../redux/authSlice";

function Header() {
  const user = useSelector(selectUser);
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="header">
      <Link to="/" className="logo" onClick={closeMenu}>JD'z Hotels</Link>

      <button
        className="menu-btn"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>

      <nav className={open ? "nav open" : "nav"}>
        <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
        <NavLink to="/hotels" onClick={closeMenu}>Hotels</NavLink>

        {user?.role === "admin" && (
          <>
            <NavLink to="/admin" onClick={closeMenu}>Dashboard</NavLink>
            <NavLink to="/add" onClick={closeMenu}>Add hotel</NavLink>
          </>
        )}

        {user?.role === "user" && (
          <>
            <NavLink to="/saved" onClick={closeMenu}>Saved</NavLink>
            <NavLink to="/bookings" onClick={closeMenu}>My bookings</NavLink>
          </>
        )}

        {user ? (
          <div className="nav-user">
            <span>Hi, {user.name}</span>
            <Link to="/logout" className="btn btn-light" onClick={closeMenu}>Log out</Link>
          </div>
        ) : (
          <div className="nav-user">
            <Link to="/login" className="btn btn-light" onClick={closeMenu}>Log in</Link>
            <Link to="/register" className="btn" onClick={closeMenu}>Register</Link>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;
