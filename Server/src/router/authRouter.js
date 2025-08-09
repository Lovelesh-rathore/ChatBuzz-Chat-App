import express from "express";
import { register, login, googleLogin } from "../controller/authController.js";

const router = express.Router();

// Route for user registration
router.post("/register", register);
// Route for user login
router.post("/login", login);
router.post("/googleLogin", googleLogin);

export default router;
