import tryCatch from "../middlewares/tryCatch.js";
import { User } from "../models/user.js";
import bcrypt from "bcrypt";
import crypto from "crypto";
import sendMail from "../config/sendMail.js";

/**
 * Initiates the forgot password flow by sending a reset link to the user's email.
 */
export const forgotPassword = tryCatch(async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.json({
      message: "If email exists, reset link has been sent",
    });
  }

  const resetToken = crypto.randomBytes(32).toString("hex");

  user.resetPasswordToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  user.resetPasswordExpire = Date.now() + 15 * 60 * 1000; // 15 minutes

  await user.save();

  // Ensure this uses the environment variable in production
  const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";
  const resetLink = `${clientUrl}/reset-password/${resetToken}`;

  await sendMail({
    email,
    subject: "Reset Password",
    html: `<a href="${resetLink}">Click here to reset your password: ${resetLink}</a>`,
  });

  res.json({ message: "Reset link sent" });
});

/**
 * Resets the password using a valid reset token.
 */
export const resetPassword = tryCatch(async (req, res) => {
  const hashedToken = crypto
    .createHash("sha256")
    .update(req.params.token)
    .digest("hex");

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({ message: "Invalid or expired token" });
  }

  user.password = await bcrypt.hash(req.body.password, 10);
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;

  await user.save();

  res.json({ message: "Password reset successful" });
});

/**
 * Retrieves the currently authenticated user's profile.
 */
export const myProfile = tryCatch(async (req, res) => {
  res.json({ user: req.user });
});

/**
 * A sample controller to verify admin access.
 */
export const adminController = tryCatch(async (req, res) => {
  res.json({ message: "Hello Admin. You have access to secure data." });
});
