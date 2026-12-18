import { useState } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const icon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function HotelMap({ hotel }) {
  const [message, setMessage] = useState("");
  const position = [hotel.latitude, hotel.longitude];

  const handleDistance = () => {
    if (!navigator.geolocation) {
      setMessage("Your browser does not support location");
      return;
    }

    setMessage("Finding your location...");
    navigator.geolocation.getCurrentPosition(
      (result) => {
        const { latitude, longitude } = result.coords;
        const meters = L.latLng(position).distanceTo([latitude, longitude]);
        setMessage(`This hotel is ${Math.round(meters / 1000)} km from you`);
      },
      () => setMessage("Could not get your location. Please allow location access."),
      { timeout: 10000 }
    );
  };

  return (
    <div>
      <MapContainer
        key={hotel.id}
        center={position}
        zoom={13}
        scrollWheelZoom={false}
        className="map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position} icon={icon} alt={hotel.title}>
          <Popup>{hotel.title}</Popup>
        </Marker>
      </MapContainer>

      <button className="btn btn-light" onClick={handleDistance}>
        How far is it from me?
      </button>
      {message && <p>{message}</p>}
    </div>
  );
}

export default HotelMap;
