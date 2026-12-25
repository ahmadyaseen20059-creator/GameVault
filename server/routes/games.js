import express from "express";
import Game from "../models/Game.js";
import requireAuth from "../middleware/requireAuth.js";
import requireGameOwner from "../middleware/requireGameOwner.js";

const router = express.Router();

// Only these fields can be sent by the client.
// "owner" is not in the list: it is always set by the server.
const ALLOWED_FIELDS = [
  "title",
  "genre",
  "platform",
  "status",
  "image",
  "description",
  "rating",
  "year"
];

function pickGameFields(body = {}) {
  const fields = {};

  for (const field of ALLOWED_FIELDS) {
    if (body[field] !== undefined) {
      fields[field] = body[field];
    }
  }

  return fields;
}

// Send the owner's username with the game (never the email or password)
function withOwner(game) {
  return game.populate("owner", "username");
}

// Every game route needs a logged-in user
router.use(requireAuth);

// GET /api/games - all games (the React app has a "My Games" filter)
router.get("/", async (req, res, next) => {
  try {
    const games = await Game.find()
      .populate("owner", "username")
      .sort({ title: 1 });

    res.json(games);
  } catch (error) {
    next(error);
  }
});

// GET /api/games/:id - one game
router.get("/:id", async (req, res, next) => {
  try {
    const game = await Game.findById(req.params.id).populate("owner", "username");

    if (!game) {
      return res.status(404).json({ message: "Game not found" });
    }

    res.json(game);
  } catch (error) {
    next(error);
  }
});

// POST /api/games - add a new game
router.post("/", async (req, res, next) => {
  try {
    const game = await Game.create({
      ...pickGameFields(req.body),
      owner: req.user._id
    });

    res.status(201).json(await withOwner(game));
  } catch (error) {
    next(error);
  }
});

// PUT /api/games/:id - edit game details (owner only)
router.put("/:id", requireGameOwner, async (req, res, next) => {
  try {
    req.game.set(pickGameFields(req.body));
    await req.game.save();

    res.json(await withOwner(req.game));
  } catch (error) {
    next(error);
  }
});

// PATCH /api/games/:id - change status (owner only)
router.patch("/:id", requireGameOwner, async (req, res, next) => {
  try {
    if (!req.body?.status) {
      return res.status(400).json({ message: "Status is required" });
    }

    req.game.status = req.body.status;
    await req.game.save();

    res.json(await withOwner(req.game));
  } catch (error) {
    next(error);
  }
});

// DELETE /api/games/:id - delete a game (owner only)
router.delete("/:id", requireGameOwner, async (req, res, next) => {
  try {
    await req.game.deleteOne();

    res.json({ message: "Game deleted successfully" });
  } catch (error) {
    next(error);
  }
});

export default router;
