import "dotenv/config";
import express from "express";
import cors from "cors";
import session from "express-session";
import MongoStore from "connect-mongo";
import mongoose from "mongoose";

import connectDB from "./config/db.js";
import { sessionCookieOptions, SESSION_COOKIE_NAME } from "./config/session.js";
import authRoutes from "./routes/authRoutes.js";
import gameRoutes from "./routes/games.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 5000;
const isProduction = process.env.NODE_ENV === "production";

// The browser sends the origin without a trailing slash, so remove it here
const CLIENT_URL = (process.env.CLIENT_URL || "http://localhost:5173").replace(/\/+$/, "");

if (!process.env.MONGO_URI || !process.env.SESSION_SECRET) {
  throw new Error("MONGO_URI and SESSION_SECRET must be set");
}

await connectDB();

// Render terminates HTTPS in front of the app; needed for secure cookies
if (isProduction) {
  app.set("trust proxy", 1);
}

app.disable("x-powered-by");

app.use(cors({
  origin: CLIENT_URL,
  credentials: true
}));

app.use(express.json());

app.use(session({
  name: SESSION_COOKIE_NAME,
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,

  // Sessions are stored in MongoDB, so they survive server restarts
  store: MongoStore.create({
    client: mongoose.connection.getClient(),
    collectionName: "sessions"
  }),

  cookie: {
    ...sessionCookieOptions,
    maxAge: 1000 * 60 * 60 * 24 * 7
  }
}));

app.get("/", (req, res) => {
  res.json({ message: "GameVault API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/games", gameRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`GameVault server running on port ${PORT}`);
});
