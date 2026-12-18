// sample photos for the gallery in the detail page
const rooms = [
  "1566665797739-1674de7a421a",
  "1505693416388-ac5ce068fe85",
  "1618773928121-c32242e63f39",
  "1512918728675-ed5a9ecdebfd",
  "1568495248636-6432b97bd949",
  "1609949279531-cf48d64bed89",
  "1598928636135-d146006ff4be",
  "1586105251261-72a756497a11",
  "1521783988139-89397d761dce",
];

const bathrooms = [
  "1552321554-5fefe8c9ef14",
  "1584622650111-993a426fbf0a",
  "1620626011761-996317b8d101",
  "1600566752355-35792bedcfea",
  "1507652313519-d4e9174996dd",
];

const food = [
  "1589301760014-d929f3979dbc",
  "1567337710282-00832b415979",
  "1630383249896-424e482df921",
  "1601050690597-df0568f70950",
  "1585937421612-70a008356fbe",
];

const dining = [
  "1517248135467-4c7edcad34c4",
  "1555396273-367ea4eb4db5",
  "1559339352-11d035aa65de",
  "1519690889869-e705e59f72e1",
  "1521017432531-fbd92d768814",
];

const photo = (id) =>
  `https://images.unsplash.com/photo-${id}?w=800&h=550&fit=crop&q=75`;

const pick = (list, number) => photo(list[number % list.length]);

export function getGallery(hotel) {
  return [
    { src: hotel.image, alt: hotel.title },
    { src: pick(rooms, hotel.id), alt: `Room at ${hotel.title}` },
    { src: pick(bathrooms, hotel.id), alt: `Bathroom at ${hotel.title}` },
    { src: pick(dining, hotel.id), alt: `Dining area at ${hotel.title}` },
    { src: pick(food, hotel.id), alt: `Food served at ${hotel.title}` },
  ];
}
