import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import AddHotel from "./pages/AddHotel";
import Admin from "./pages/Admin";
import Booking from "./pages/Booking";
import Confirmation from "./pages/Confirmation";
import EditHotel from "./pages/EditHotel";
import Home from "./pages/Home";
import HotelDetail from "./pages/HotelDetail";
import HotelList from "./pages/HotelList";
import Login from "./pages/Login";
import Logout from "./pages/Logout";
import MyBookings from "./pages/MyBookings";
import NotFound from "./pages/NotFound";
import Register from "./pages/Register";
import Saved from "./pages/Saved";

function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hotels" element={<HotelList />} />
          <Route path="/hotel/:id" element={<HotelDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/register" element={<Register />} />

          {/* only for users */}
          <Route
            path="/book/:hotelId/:roomId"
            element={<ProtectedRoute role="user"><Booking /></ProtectedRoute>}
          />
          <Route
            path="/bookings"
            element={<ProtectedRoute role="user"><MyBookings /></ProtectedRoute>}
          />
          <Route
            path="/saved"
            element={<ProtectedRoute role="user"><Saved /></ProtectedRoute>}
          />
          <Route
            path="/booking/:id"
            element={<ProtectedRoute><Confirmation /></ProtectedRoute>}
          />

          {/* only for admin */}
          <Route
            path="/admin"
            element={<ProtectedRoute role="admin"><Admin /></ProtectedRoute>}
          />
          <Route
            path="/add"
            element={<ProtectedRoute role="admin"><AddHotel /></ProtectedRoute>}
          />
          <Route
            path="/edit/:id"
            element={<ProtectedRoute role="admin"><EditHotel /></ProtectedRoute>}
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
