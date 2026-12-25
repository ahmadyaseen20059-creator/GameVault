import { Router } from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import requireAuth from "../middleware/requireAuth.js";
import { sessionCookieOptions, SESSION_COOKIE_NAME } from "../config/session.js";

const router = Router();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// bcrypt only uses the first 72 bytes of a password
const MAX_PASSWORD_BYTES = 72;

// Rejects missing values and non-strings (e.g. { "email": { "$ne": null } })
function isFilledString(value) {
  return typeof value === "string" && value.trim() !== "";
}

// Only these user fields are sent to the client - never the password hash
function toPublicUser(user) {
  return { id: user._id, username: user.username, email: user.email };
}

// Starts a new session ID, then saves the user in it
function startSession(req, userId) {
  return new Promise((resolve, reject) => {
    req.session.regenerate((regenerateError) => {
      if (regenerateError) return reject(regenerateError);

      req.session.userId = userId.toString();
      req.session.save((saveError) => (saveError ? reject(saveError) : resolve()));
    });
  });
}

// POST /api/auth/register
router.post("/register", async (req, res, next) => {
  try {
    const { username, email, password } = req.body || {};

    if (!isFilledString(username) || !isFilledString(email) || !isFilledString(password)) {
      return res.status(400).json({ message: "Username, email and password are required" });
    }

    const cleanUsername = username.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (cleanUsername.length < 3 || cleanUsername.length > 30) {
      return res.status(400).json({ message: "Username must be between 3 and 30 characters" });
    }
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      return res.status(400).json({ message: "Please enter a valid email address" });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: "Password must be at least 8 characters" });
    }
    if (Buffer.byteLength(password) > MAX_PASSWORD_BYTES) {
      return res.status(400).json({ message: "Password is too long (maximum 72 characters)" });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({ message: "Email is already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({
      username: cleanUsername,
      email: normalizedEmail,
      password: hashedPassword
    });

    await startSession(req, user._id);

    res.status(201).json({
      message: "Account created successfully",
      user: toPublicUser(user)
    });
  } catch (error) {
    // Two requests with the same email at the same moment
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email is already registered" });
    }
    next(error);
  }
});

// POST /api/auth/login
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body || {};

    if (!isFilledString(email) || !isFilledString(password)) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");

    // Same message for both cases, so nobody can find out which emails exist
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    await startSession(req, user._id);

    res.json({
      message: "Logged in successfully",
      user: toPublicUser(user)
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/auth/logout
router.post("/logout", (req, res, next) => {
  req.session.destroy((error) => {
    if (error) return next(error);

    res.clearCookie(SESSION_COOKIE_NAME, sessionCookieOptions);
    res.json({ message: "Logged out successfully" });
  });
});

// GET /api/auth/me
router.get("/me", requireAuth, (req, res) => {
  res.json({ user: toPublicUser(req.user) });
});

export default router;
