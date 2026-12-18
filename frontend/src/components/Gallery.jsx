import { useState } from "react";
import { getGallery } from "../data/gallery";

function Gallery({ hotel }) {
  const photos = getGallery(hotel);
  const [active, setActive] = useState(0);

  return (
    <div className="gallery">
      <img className="gallery-main" src={photos[active].src} alt={photos[active].alt} />
      <div className="thumbs">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            className={index === active ? "active" : ""}
            onClick={() => setActive(index)}
          >
            <img src={photo.src} alt={photo.alt} />
          </button>
        ))}
      </div>
    </div>
  );
}

export default Gallery;
