import { formatPrice } from "../utils/booking";
import { formatDate } from "../utils/dates";

function BillSummary({ bill }) {
  return (
    <dl className="bill">
      <dt>Check-in</dt>
      <dd>{formatDate(bill.checkIn)}</dd>
      <dt>Check-out</dt>
      <dd>{formatDate(bill.checkOut)}</dd>
      <dt>Nights</dt>
      <dd>{bill.nights}</dd>
      <dt>Guests</dt>
      <dd>{bill.guests}</dd>
      <dt>Room</dt>
      <dd>{bill.roomCount} x {bill.roomName}</dd>
      <dt>Room total</dt>
      <dd>{formatPrice(bill.roomTotal)}</dd>
      <dt>Taxes (12%)</dt>
      <dd>{formatPrice(bill.tax)}</dd>
      <dt className="bill-total">Total</dt>
      <dd className="bill-total">{formatPrice(bill.total)}</dd>
    </dl>
  );
}

export default BillSummary;
