import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Field from "../components/Field";
import demoUsers from "../data/users";
import { login, selectUser } from "../redux/authSlice";

function Login() {
  const users = useSelector((state) => state.auth.users);
  const currentUser = useSelector(selectUser);
  const dispatch = useDispatch();
  const location = useLocation();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  if (currentUser) {
    const home = currentUser.role === "admin" ? "/admin" : "/";
    return <Navigate to={location.state?.from || home} replace />;
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = users.find(
      (item) =>
        item.email === form.email.trim().toLowerCase() &&
        item.password === form.password
    );

    if (!user) {
      setError("Email or password is wrong");
      return;
    }

    dispatch(login(user.id));
  };

  const fillDemo = (role) => {
    const user = demoUsers.find((item) => item.role === role);
    setForm({ email: user.email, password: user.password });
    setError("");
  };

  return (
    <div className="container auth-page">
      <Helmet>
        <title>Log in | JD'z Hotels</title>
        <meta name="description" content="Log in to book hotels and see your bookings." />
      </Helmet>

      <h1>Log in</h1>
      <p className="page-text">Log in to book a hotel and see your bookings.</p>

      <form className="box" onSubmit={handleSubmit} noValidate>
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
        />
        <Field
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
        />
        {error && <p className="error">{error}</p>}
        <button type="submit" className="btn full">Log in</button>

        <div className="demo-buttons">
          <button type="button" className="text-btn" onClick={() => fillDemo("user")}>
            Fill demo guest
          </button>
          <button type="button" className="text-btn" onClick={() => fillDemo("admin")}>
            Fill demo admin
          </button>
        </div>
      </form>

      <p>
        New here?{" "}
        <Link to="/register" state={location.state} className="text-btn">
          Create an account
        </Link>
      </p>
    </div>
  );
}

export default Login;
