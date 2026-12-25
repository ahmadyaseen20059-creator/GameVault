import mongoose from "mongoose";

export const GAME_STATUSES = ["Backlog", "Playing", "Completed"];

const MIN_YEAR = 1950;
const MAX_YEAR = new Date().getFullYear() + 5;

const gameSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [100, "Title cannot be longer than 100 characters"]
    },
    genre: {
      type: String,
      trim: true,
      maxlength: [50, "Genre cannot be longer than 50 characters"]
    },
    platform: {
      type: String,
      trim: true,
      maxlength: [50, "Platform cannot be longer than 50 characters"]
    },
    status: {
      type: String,
      enum: {
        values: GAME_STATUSES,
        message: "Status must be Backlog, Playing or Completed"
      },
      default: "Backlog"
    },
    image: {
      type: String,
      trim: true,
      maxlength: [500, "Image URL cannot be longer than 500 characters"],
      validate: {
        validator: (value) => !value || /^https?:\/\/\S+$/i.test(value),
        message: "Image URL must start with http:// or https://"
      }
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, "Description cannot be longer than 1000 characters"]
    },
    rating: {
      type: Number,
      min: [0, "Rating must be between 0 and 10"],
      max: [10, "Rating must be between 0 and 10"]
    },
    year: {
      type: Number,
      min: [MIN_YEAR, `Release year must be ${MIN_YEAR} or later`],
      max: [MAX_YEAR, `Release year cannot be after ${MAX_YEAR}`],
      validate: {
        validator: (value) => value === null || value === undefined || Number.isInteger(value),
        message: "Release year must be a whole number"
      }
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

const Game = mongoose.model("Game", gameSchema);

export default Game;
