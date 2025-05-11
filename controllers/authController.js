import dotenv from 'dotenv';
dotenv.config();

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Debug: Check what process.env.JWT_SECRET returns
const envSecret = process.env.JWT_SECRET;
console.log("Process env JWT_SECRET:", envSecret);

// Use a valid secret: if the env variable is missing or blank, use a fallback
const JWT_SECRET =
  envSecret && envSecret.trim().length > 0
    ? envSecret.trim()
    : 'defaultDevelopmentSecret';
console.log("Using JWT_SECRET:", JWT_SECRET);

const envExpire = process.env.JWT_EXPIRES_IN;
const JWT_EXPIRES_IN =
  envExpire && envExpire.trim().length > 0
    ? envExpire.trim()
    : '1h';
console.log("Using JWT_EXPIRES_IN:", JWT_EXPIRES_IN);

// Registration endpoint: requires only name, email, and password.
export const register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    // Check if a user with the email already exists.
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash the provided password.
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Create the user (other fields will default as defined in your schema).
    const user = await User.create({
      name,
      email,
      passwordHash,
    });

    // Build a token payload.
    const payload = { user: { id: user._id, role: user.role } };

    // SIGN THE TOKEN
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

    // Return a response with the token and user data (without passwordHash).
    res.status(201).json({
      token,
      user: { ...user.toObject(), passwordHash: undefined },
    });
  } catch (err) {
    console.error("Error during registration:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Login endpoint: requires only email and password.
export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    // Find the user by email.
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    // Compare the provided password with the stored hash.
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch)
      return res.status(400).json({ message: 'Invalid credentials' });

    // Build a token payload.
    const payload = { user: { id: user._id, role: user.role } };

    // SIGN THE TOKEN
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

    // Exclude the password hash from the returned user data.
    const { passwordHash, ...userData } = user.toObject();
    res.json({ token, user: userData });
  } catch (err) {
    console.error("Error during login:", err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
