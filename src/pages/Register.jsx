import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Field from "../components/Field";
import { register, selectUser } from "../redux/authSlice";
import { isEmail, isPhone } from "../utils/validate";

function Register() {
  const users = useSelector((state) => state.auth.users);
  const currentUser = useSelector(selectUser);
  const dispatch = useDispatch();
  const location = useLocation();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});

  if (currentUser) {
    return <Navigate to={location.state?.from || "/"} replace />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const newErrors = {};
    const email = form.email.trim().toLowerCase();

    if (!form.name.trim()) newErrors.name = "Name is required";

    if (!isEmail(email)) {
      newErrors.email = "Enter a valid email";
    } else if (users.some((user) => user.email === email)) {
      newErrors.email = "This email is already registered";
    }

    if (!isPhone(form.phone)) newErrors.phone = "Enter a 10 digit mobile number";
    if (form.password.length < 6) newErrors.password = "Use at least 6 characters";
    if (form.confirm !== form.password) newErrors.confirm = "Passwords do not match";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    dispatch(
      register({
        id: Date.now(),
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        password: form.password,
        role: "user",
        saved: [],
      })
    );
  };

  return (
    <div className="container auth-page">
      <Helmet>
        <title>Register | JD'z Hotels</title>
        <meta name="description" content="Create an account to book hotels." />
      </Helmet>

      <h1>Create an account</h1>
      <p className="page-text">
        Save hotels, book rooms and write reviews. This is a demo, so do not use
        your real password.
      </p>

      <form className="box" onSubmit={handleSubmit} noValidate>
        <Field
          label="Full name"
          name="name"
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />
        <Field
          label="Mobile number"
          name="phone"
          type="tel"
          autoComplete="tel-national"
          value={form.phone}
          onChange={handleChange}
          error={errors.phone}
        />
        <Field
          label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />
        <Field
          label="Confirm password"
          name="confirm"
          type="password"
          autoComplete="new-password"
          value={form.confirm}
          onChange={handleChange}
          error={errors.confirm}
        />
        <button type="submit" className="btn full">Create account</button>
      </form>

      <p>
        Already have an account?{" "}
        <Link to="/login" state={location.state} className="text-btn">Log in</Link>
      </p>
    </div>
  );
}

export default Register;
