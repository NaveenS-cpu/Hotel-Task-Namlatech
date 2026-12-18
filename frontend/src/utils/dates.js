// dates are saved as text like 2026-12-25
export function dateToText(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function getToday() {
  return dateToText(new Date());
}

export function addDays(text, days) {
  const date = new Date(text + "T00:00:00");
  date.setDate(date.getDate() + days);
  return dateToText(date);
}

export function countNights(checkIn, checkOut) {
  const ms = new Date(checkOut + "T00:00:00") - new Date(checkIn + "T00:00:00");
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

export function formatDate(text) {
  return new Date(text + "T00:00:00").toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
