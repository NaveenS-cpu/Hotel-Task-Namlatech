import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import BillSummary from "../components/BillSummary";
import { selectUser } from "../redux/authSlice";
import NotFound from "./NotFound";

function Confirmation() {
  const { id } = useParams();
  const user = useSelector(selectUser);
  const booking = useSelector((state) =>
    state.booking.bookings.find((item) => item.id === id)
  );

  const isAdmin = user.role === "admin";
  if (!booking || (!isAdmin && booking.userId !== user.id)) return <NotFound />;

  const isCancelled = booking.status === "cancelled";

  return (
    <div className="container confirm-page">
      <Helmet>
        <title>{`Booking ${booking.id} | JD'z Hotels`}</title>
        <meta name="description" content="Your booking details." />
      </Helmet>

      <h1>{isCancelled ? "Booking cancelled" : "Booking confirmed"}</h1>
      <p className="page-text">
        {isCancelled
          ? "There is nothing to pay."
          : "Please show this booking number when you check in."}
      </p>

      <div className="box">
        <h2>{booking.hotelTitle}</h2>
        <p>Booking number: <b>{booking.id}</b></p>

        <div className="two-columns">
          <BillSummary bill={booking} />
          <dl className="bill">
            <dt>Name</dt>
            <dd>{booking.name}</dd>
            <dt>Mobile</dt>
            <dd>{booking.phone}</dd>
            <dt>Email</dt>
            <dd>{booking.email}</dd>
            <dt>Arrival</dt>
            <dd>{booking.arrival}</dd>
            <dt>Request</dt>
            <dd>{booking.request || "None"}</dd>
            <dt>Payment</dt>
            <dd>Pay at the hotel</dd>
          </dl>
        </div>
      </div>

      <div className="buttons no-print">
        <button className="btn" onClick={() => window.print()}>Print</button>
        <Link to={isAdmin ? "/admin" : "/bookings"} className="btn btn-light">
          {isAdmin ? "Back to dashboard" : "My bookings"}
        </Link>
      </div>
    </div>
  );
}

export default Confirmation;
