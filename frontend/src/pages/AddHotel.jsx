import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import HotelForm from "../components/HotelForm";
import { addHotel } from "../redux/hotelSlice";

function AddHotel() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAdd = async (hotel) => {
    const newHotel = await dispatch(addHotel(hotel));
    navigate(`/hotel/${newHotel.id}`);
  };

  return (
    <>
      <Helmet>
        <title>Add Hotel | JD'z Hotels</title>
        <meta name="description" content="Add a new hotel to JD'z Hotels." />
      </Helmet>

      <div className="container">
        <h1>Add a hotel</h1>
        <HotelForm buttonText="Add Hotel" onSubmit={handleAdd} />
      </div>
    </>
  );
}

export default AddHotel;
