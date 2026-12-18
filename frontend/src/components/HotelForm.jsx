import { useState } from "react";
import { amenityList, states, types } from "../data/options";
import resizeImage from "../utils/resizeImage";

const emptyForm = {
  image: "",
  title: "",
  type: "Hotel",
  city: "",
  state: "Tamil Nadu",
  description: "",
  latitude: "",
  longitude: "",
  price: "",
  amenities: [],
};

function HotelForm({ hotel, buttonText, onSubmit }) {
  const [form, setForm] = useState(hotel || emptyForm);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const image = await resizeImage(file);
      setForm((old) => ({ ...old, image }));
      setErrors((old) => ({ ...old, image: "" }));
    } catch {
      setErrors((old) => ({ ...old, image: "Please select a valid image file" }));
    }
  };

  const handleAmenity = (item) => {
    const amenities = form.amenities.includes(item)
      ? form.amenities.filter((name) => name !== item)
      : [...form.amenities, item];
    setForm({ ...form, amenities });
  };

  const validate = () => {
    const newErrors = {};
    const { image, title, city, description, latitude, longitude, price } = form;

    if (!image) {
      newErrors.image = "Image is required";
    }

    if (!title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!city.trim()) {
      newErrors.city = "City is required";
    }

    if (!description.trim()) {
      newErrors.description = "Description is required";
    } else if (description.trim().length < 20) {
      newErrors.description = "Description should be at least 20 characters";
    }

    if (latitude === "") {
      newErrors.latitude = "Latitude is required";
    } else if (latitude < -90 || latitude > 90) {
      newErrors.latitude = "Latitude should be between -90 and 90";
    }

    if (longitude === "") {
      newErrors.longitude = "Longitude is required";
    } else if (longitude < -180 || longitude > 180) {
      newErrors.longitude = "Longitude should be between -180 and 180";
    }

    if (price === "") {
      newErrors.price = "Price is required";
    } else if (price <= 0) {
      newErrors.price = "Price should be more than 0";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    onSubmit({
      ...form,
      title: form.title.trim(),
      city: form.city.trim(),
      description: form.description.trim(),
      latitude: Number(form.latitude),
      longitude: Number(form.longitude),
      price: Number(form.price),
    });
  };

  return (
    <form className="form box" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          placeholder="Hotel name"
          value={form.title}
          onChange={handleChange}
        />
        {errors.title && <p className="error">{errors.title}</p>}
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="type">Type</label>
          <select id="type" name="type" value={form.type} onChange={handleChange}>
            {types.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="city">City</label>
          <input
            id="city"
            name="city"
            type="text"
            placeholder="Madurai"
            value={form.city}
            onChange={handleChange}
          />
          {errors.city && <p className="error">{errors.city}</p>}
        </div>

        <div className="field">
          <label htmlFor="state">State</label>
          <select id="state" name="state" value={form.state} onChange={handleChange}>
            {states.map((state) => (
              <option key={state}>{state}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows="5"
          placeholder="Write about the hotel"
          value={form.description}
          onChange={handleChange}
        />
        {errors.description && <p className="error">{errors.description}</p>}
      </div>

      <div className="field">
        <label htmlFor="price">Price per night (₹)</label>
        <input
          id="price"
          name="price"
          type="number"
          placeholder="2500"
          value={form.price}
          onChange={handleChange}
        />
        {errors.price && <p className="error">{errors.price}</p>}
      </div>

      <div className="field">
        <label htmlFor="image">Hotel image</label>
        <input id="image" type="file" accept="image/*" onChange={handleImage} />
        {errors.image && <p className="error">{errors.image}</p>}
        {form.image && (
          <img className="preview" src={form.image} alt="Hotel preview" />
        )}
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="latitude">Latitude</label>
          <input
            id="latitude"
            name="latitude"
            type="number"
            step="any"
            placeholder="13.0827"
            value={form.latitude}
            onChange={handleChange}
          />
          {errors.latitude && <p className="error">{errors.latitude}</p>}
        </div>

        <div className="field">
          <label htmlFor="longitude">Longitude</label>
          <input
            id="longitude"
            name="longitude"
            type="number"
            step="any"
            placeholder="80.2707"
            value={form.longitude}
            onChange={handleChange}
          />
          {errors.longitude && <p className="error">{errors.longitude}</p>}
        </div>
      </div>

      <fieldset className="field">
        <legend>Amenities</legend>
        <div className="check-list">
          {amenityList.map((item) => (
            <label key={item} className="check">
              <input
                type="checkbox"
                checked={form.amenities.includes(item)}
                onChange={() => handleAmenity(item)}
              />
              {item}
            </label>
          ))}
        </div>
      </fieldset>

      <button type="submit" className="btn">{buttonText}</button>
    </form>
  );
}

export default HotelForm;
