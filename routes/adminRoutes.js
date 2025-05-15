// routes/adminRoutes.js
import express from "express";
import { getUsers, getServices, createDispute, getReports } from "../controllers/adminController.js";
import { auth } from "../middlewares/auth.js";  // Ensure your auth middleware verifies admin privileges if needed

const router = express.Router();

// Retrieve and manage user accounts
router.get("/users", auth, getUsers);

// Moderate published services
router.get("/services", auth, getServices);

// Manage dispute cases (record a dispute)
router.post("/disputes", auth, createDispute);

// Generate and view financial/activity reports
router.get("/reports", auth, getReports);

export default router;
