import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { selectUser, toggleSaved } from "../redux/authSlice";

function SaveButton({ hotel }) {
  const user = useSelector(selectUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  if (user?.role === "admin") return null;

  const isSaved = user ? user.saved.includes(hotel.id) : false;

  const handleClick = () => {
    if (!user) {
      navigate("/login", { state: { from: location.pathname } });
      return;
    }
    dispatch(toggleSaved(hotel.id));
  };

  return (
    <button
      className={isSaved ? "save-btn saved" : "save-btn"}
      aria-label={isSaved ? "Remove from saved" : "Save this hotel"}
      onClick={handleClick}
    >
      {isSaved ? "♥" : "♡"}
    </button>
  );
}

export default SaveButton;
