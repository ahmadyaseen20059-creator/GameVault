// Success or error message shown under the navigation bar
function Notice({ notice, onClose }) {
  if (!notice) return null;

  return (
    <div className={`notice ${notice.type}`} role="status">
      <span>{notice.text}</span>
      <button onClick={onClose} aria-label="Dismiss message">×</button>
    </div>
  );
}

export default Notice;
