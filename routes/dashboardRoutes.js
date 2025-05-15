// routes/dashboardRoutes.js
import express from "express";
import { getFreelancerDashboard, getAdminDashboard } from "../controllers/dashboardController.js";
import { auth } from "../middlewares/auth.js"; // Ensure your auth middleware is in place.

const router = express.Router();

// Endpoint for freelancer dashboard analytics
router.get("/freelancer", auth, getFreelancerDashboard);

// Endpoint for admin dashboard analytics
router.get("/admin", auth, getAdminDashboard);

export default router;
