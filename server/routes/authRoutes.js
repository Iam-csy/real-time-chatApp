import express from "express";
import { signup, login, logout, allUsers, getMe } from "../controllers/authController.js";
import { protectRoute } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.get("/allusers", protectRoute, allUsers);
router.get("/me", protectRoute, getMe);

export default router;

