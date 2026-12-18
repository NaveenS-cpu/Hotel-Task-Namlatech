function Popup({ title, message, confirmText, onClose, onConfirm }) {
  return (
    <div className="popup-bg">
      <div className="popup" role="dialog" aria-label={title}>
        <h2>{title}</h2>
        <p>{message}</p>

        {onConfirm ? (
          <div className="popup-buttons">
            <button className="btn btn-light" onClick={onClose}>Go back</button>
            <button className="btn btn-danger" onClick={onConfirm}>{confirmText}</button>
          </div>
        ) : (
          <button className="btn" onClick={onClose}>OK</button>
        )}
      </div>
    </div>
  );
}

export default Popup;
