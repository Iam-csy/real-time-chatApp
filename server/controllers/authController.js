import User from "../models/User.js";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

const cookieOptions = () => ({
  httpOnly: true,
  sameSite: env.cookieSameSite,
  secure: env.cookieSecure,
});

const generateTokenAndSetCookie = (userId, res) => {
  const expiresIn = process.env.JWT_EXPIRES_IN || "15d";
  const token = jwt.sign({ userId }, env.jwtSecret, { expiresIn });

  res.cookie("jwt", token, {
    ...cookieOptions(),
    maxAge: 15 * 24 * 60 * 60 * 1000,
  });

  return token;
};

export const signup = async (req, res) => {
  try {
    const { name, username, password } = req.body;

    if (!name || !username || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const userExists = await User.findOne({ username });
    if (userExists) {
      return res.status(400).json({ message: "Username already exists" });
    }

    const user = await User.create({
      name,
      username,
      password,
    });

    if (user) {
      generateTokenAndSetCookie(user._id, res);

      return res.status(201).json({
        user: {
          _id: user._id,
          name: user.name,
          username: user.username,
        },
      });
    } else {
      return res.status(400).json({ message: "Invalid user data" });
    }
  } catch (error) {
    console.error("Error in signup controller:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: "Invalid username or password" });
    }


    const isPasswordCorrect = await user.matchPassword(password);
    if (!isPasswordCorrect) {
      return res.status(400).json({ message: "Invalid username or password" });
    }

    generateTokenAndSetCookie(user._id, res);

    return res.status(200).json({
      user: {
        _id: user._id,
        name: user.name,
        username: user.username,
      },
    });
  } catch (error) {
    console.error("Error in login controller:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};


export const logout = async (req, res) => {
  try {
    res.cookie("jwt", "", {
      ...cookieOptions(),
      maxAge: 0,
    });
    return res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.error("Error in logout controller:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};


export const allUsers = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;


    const users = await User.find({ _id: { $ne: loggedInUserId } }).select("-password");

    return res.status(200).json({ users });
  } catch (error) {
    console.error("Error in allUsers controller:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ user });
  } catch (error) {
    console.error("Error in getMe controller:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

