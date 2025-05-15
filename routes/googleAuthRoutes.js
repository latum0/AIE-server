// routes/googleAuthRoutes.js
import express from "express";
import passport from "passport";

const router = express.Router();

/**
 * Initiate Google authentication.
 * When a client visits this endpoint, they are redirected to Google
 * for authentication.
 */
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

/**
 * Callback endpoint that Google will redirect the user to after authentication.
 * If authentication fails, the user is redirected to /login.
 * On success, you can choose to redirect the user to your frontend,
 * or generate a token and send it back.
 */
router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/login" }),
  (req, res) => {
    // Successful authentication.
    // For now, redirect to the home page.
    // You could optionally generate a JWT here or send a success message.
    res.redirect("/");
  }
);

export default router;
