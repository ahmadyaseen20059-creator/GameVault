import GameImage from "./GameImage";

function GameCard({ game, isOwner, onSelect }) {
  return (
    <div className="game-card">
      <GameImage className="card-image" src={game.image} alt={game.title} />

      <button className="game-title" onClick={() => onSelect(game._id)}>
        {game.title}
      </button>

      <p>{game.status}</p>
      <p className="owner">
        {isOwner ? "Your game" : `Added by ${game.owner?.username || "unknown user"}`}
      </p>
    </div>
  );
}

export default GameCard;
