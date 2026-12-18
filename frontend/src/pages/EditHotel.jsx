import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import HotelForm from "../components/HotelForm";
import Popup from "../components/Popup";
import { updateHotel } from "../redux/hotelSlice";
import NotFound from "./NotFound";

function EditHotel() {
  const { id } = useParams();
  const hotel = useSelector((state) =>
    state.hotel.hotels.find((item) => item.id === Number(id))
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);

  if (!hotel) return <NotFound />;

  const handleUpdate = async (updatedHotel) => {
    await dispatch(updateHotel(updatedHotel));
    setShowSuccess(true);
  };

  return (
    <>
      <Helmet>
        <title>{`Edit ${hotel.title} | JD'z Hotels`}</title>
        <meta name="description" content={`Edit the details of ${hotel.title}.`} />
      </Helmet>

      <div className="container">
        <h1>Edit hotel</h1>
        <HotelForm hotel={hotel} buttonText="Save Changes" onSubmit={handleUpdate} />
      </div>

      {showSuccess && (
        <Popup
          title="Success"
          message="Hotel updated successfully."
          onClose={() => navigate(`/hotel/${hotel.id}`)}
        />
      )}
    </>
  );
}

export default EditHotel;
