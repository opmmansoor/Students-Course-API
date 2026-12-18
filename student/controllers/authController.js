
import {
  registerUser,
  loginUser,
  refreshAccessToken,
  logoutUser,
} from "../services/authService.js";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/api/auth",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

// REGISTER
export const register = async (req, res, next) => {
  try {
    const user = await registerUser(req.body);

    res.status(201).json({
      success: true,
      message: "Registration successful",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// LOGIN
export const login = async (req, res, next) => {
  try {
    const result = await loginUser(
      req.body.email,
      req.body.password
    );

    res.cookie(
      "refreshToken",
      result.refreshToken,
      cookieOptions
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      user: result.user,
      accessToken: result.accessToken,
    });
  } catch (error) {
    next(error);
  }
};

// REFRESH
export const refresh = async (req, res, next) => {
  try {
    const result = await refreshAccessToken(
      req.cookies.refreshToken
    );

    res.cookie(
      "refreshToken",
      result.refreshToken,
      cookieOptions
    );

    res.status(200).json({
      success: true,
      message: "Token refreshed successfully",
      accessToken: result.accessToken,
    });
  } catch (error) {
    next(error);
  }
};

// LOGOUT
export const logout = async (req, res, next) => {
  try {
    await logoutUser(req.user._id);

    res.clearCookie("refreshToken", {
      ...cookieOptions,
      maxAge: undefined,
    });

    res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    next(error);
  }
};
