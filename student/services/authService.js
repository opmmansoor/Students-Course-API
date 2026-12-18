import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import User from "../models/User.js";

import {
  generateAccessToken,
  generateRefreshToken,
  hashToken,
} from "../utils/tokenUtils.js";

const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// Remove sensitive fields from user response
const safeUser = (user) => {
  const data = user.toObject();

  delete data.password;
  delete data.refreshTokenHash;

  return data;
};

// REGISTER
export const registerUser = async (userData) => {
  const { name, email, password } = userData;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw createError("Email already registered", 409);
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: "student",
  });

  return safeUser(user);
};

// LOGIN
export const loginUser = async (email, password) => {
  const user = await User.findOne({ email }).select(
    "+password +refreshTokenHash",
  );

  if (!user) {
    throw createError("Invalid email or password", 401);
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw createError("Invalid email or password", 401);
  }

  const accessToken = generateAccessToken(user._id.toString());

  const refreshToken = generateRefreshToken(user._id.toString());

  user.refreshTokenHash = hashToken(refreshToken);

  await user.save();

  return {
    user: safeUser(user),
    accessToken,
    refreshToken,
  };
};

// REFRESH ACCESS TOKEN
export const refreshAccessToken = async (refreshToken) => {
  if (!refreshToken) {
    throw createError("Refresh token required", 401);
  }

  let decoded;

  try {
    decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
  } catch {
    throw createError("Invalid or expired refresh token", 401);
  }

  const user = await User.findById(decoded.sub).select("+refreshTokenHash");

  if (!user || !user.refreshTokenHash) {
    throw createError("Invalid refresh session", 401);
  }

  if (hashToken(refreshToken) !== user.refreshTokenHash) {
    throw createError("Refresh token has been revoked", 401);
  }

  // Rotate refresh token
  const newAccessToken = generateAccessToken(user._id.toString());

  const newRefreshToken = generateRefreshToken(user._id.toString());

  user.refreshTokenHash = hashToken(newRefreshToken);

  await user.save();

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
  };
};

// LOGOUT
export const logoutUser = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw createError("User not found", 404);
  }

  user.refreshTokenHash = null;

  await user.save();

  return true;
};
