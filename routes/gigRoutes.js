// src/routes/gigRoutes.js
import express from "express";
import {
  createGig,
  updateGig,
  deleteGig,
  getGig,
  getGigs,
  getGigsByFreelancer,
  searchGigs,
} from "../controllers/gigController.js";
import { auth } from "../middlewares/auth.js";

const router = express.Router();

// Protected endpoints (require an authenticated user)
// Notice that we've removed the parser middleware because image uploads are now handled separately.
router.post("/", auth, createGig);
router.put("/:id", auth, updateGig);
router.delete("/:id", auth, deleteGig);

// Public endpoints
router.get("/freelancer/:freelancerId", getGigsByFreelancer);
router.get("/search", searchGigs);
router.get("/", getGigs);
router.get("/:id", getGig);

export default router;
