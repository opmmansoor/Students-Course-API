
import User from "../models/User.js";

// GET ALL USERS (Admin)
export const getAllUsers = async () => {
  const users = await User.find().sort({ createdAt: -1 });

  return users;
};

// GET USER PROFILE
export const getUserProfile = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return user;
};

// UPDATE USER PROFILE
export const updateUserProfile = async (userId, data) => {
  // Allow only name and email updates
  const allowedFields = ["name", "email"];

  const updates = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      updates[field] = data[field];
    }
  }

  const user = await User.findByIdAndUpdate(
    userId,
    updates,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return user;
};
