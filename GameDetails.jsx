import GameImage from "./GameImage";

// Edit, status and delete buttons are only shown to the owner.
// The server also checks ownership, so hiding them is not the only protection.
function GameDetails({ game, isOwner, busy, onChangeStatus, onEdit, onDelete, onClose }) {
  return (
    <>
      <h2>{game.title}</h2>
      <GameImage className="details-image" src={game.image} alt={game.title} />

      <p>Genre: {game.genre || "-"}</p>
      <p>Platform: {game.platform || "-"}</p>
      <p>Status: {game.status}</p>
      <p>Rating: {game.rating ?? "-"}/10</p>
      <p>Release Year: {game.year ?? "-"}</p>
      {game.description && <p>{game.description}</p>}

      {isOwner ? (
        <>
          <button onClick={onChangeStatus} disabled={Boolean(busy)}>
            {busy === "status" ? "Updating..." : "Change Status"}
          </button>
          <button onClick={onEdit} disabled={Boolean(busy)}>
            Edit Game
          </button>
          <button className="danger" onClick={onDelete} disabled={Boolean(busy)}>
            {busy === "delete" ? "Deleting..." : "Delete Game"}
          </button>
        </>
      ) : (
        <p className="owner">
          Added by {game.owner?.username || "unknown user"}. Only the owner can edit or delete it.
        </p>
      )}

      <button className="secondary" onClick={onClose}>
        Close Details
      </button>
    </>
  );
}

export default GameDetails;
