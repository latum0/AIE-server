// routes/reviewRoutes.js
import express from "express";
import { createReview, getReviewsForFreelancer, updateReview, deleteReview } from "../controllers/reviewController.js";
import { auth } from "../middlewares/auth.js"; // Authentication middleware

const router = express.Router();

// Submit a new review (client must be logged in)
router.post("/", auth, createReview);

// Retrieve reviews for a specific freelancer (public or optional auth)
router.get("/:freelancerId", getReviewsForFreelancer);

// Update an existing review (only the client who submitted can update)
router.put("/:reviewId", auth, updateReview);

// Delete a review (only the client who submitted can delete)
router.delete("/:reviewId", auth, deleteReview);

export default router;
