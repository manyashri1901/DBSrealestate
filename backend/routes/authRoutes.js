// backend/routes/authRoutes.js
import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";
const router = express.Router();
// POST request for signup
router.post("/signup", registerUser);
// POST request for login
router.post("/login", loginUser);
export default router;
