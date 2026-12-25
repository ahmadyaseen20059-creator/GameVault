import Game from "../models/Game.js";

// Runs after requireAuth. Only the owner can continue to the route.
export default async function requireGameOwner(req, res, next) {
  try {
    const game = await Game.findById(req.params.id);

    if (!game) {
      return res.status(404).json({ message: "Game not found" });
    }

    if (game.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You are not allowed to modify this game" });
    }

    req.game = game;
    next();
  } catch (error) {
    // An invalid ID gives a CastError, which errorHandler turns into 400
    next(error);
  }
}
