import express from "express";
import {
  forgotPassword,
  myProfile,
  resetPassword,
  adminController,
} from "../controllers/userController.js";
import {
  loginUser,
  logutUser,
  refreshCSRF,
  refreshToken,
  registerUser,
  verifyOtp,
  verifyUser,
} from "../controllers/authController.js";
import { authorizedAdmin, isAuth } from "../middlewares/isAuth.js";
import { verifyCSRFToken } from "../config/csrfMiddleware.js";

const router = express.Router();

// Authentication Routes
router.post("/register", registerUser);
router.post("/verify/:token", verifyUser);
router.post("/login", loginUser);
router.post("/verify", verifyOtp);
router.post("/refresh", refreshToken);
router.post("/logout", isAuth, verifyCSRFToken, logutUser);
router.post("/refresh-csrf", isAuth, refreshCSRF);

// User/Profile Routes
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
router.get("/me", isAuth, myProfile);

// Admin Routes
router.get("/admin", isAuth, authorizedAdmin, adminController);

export default router;
