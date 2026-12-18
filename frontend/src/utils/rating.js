export function getRating(hotelId, reviews) {
  const list = reviews.filter((review) => review.hotelId === hotelId);
  if (list.length === 0) return { average: 0, count: 0 };

  const sum = list.reduce((total, review) => total + review.rating, 0);
  return { average: Number((sum / list.length).toFixed(1)), count: list.length };
}

export function getRatingText(average) {
  if (average >= 4.5) return "Excellent";
  if (average >= 4) return "Very good";
  if (average >= 3) return "Good";
  return "Okay";
}
