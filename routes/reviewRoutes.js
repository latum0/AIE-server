import express from "express";
import Review from "../models/Review.js";

const router = express.Router();

// Get all reviews
router.get("/api/reviews", async (req, res) => {
  try {
    const reviews = await Review.find().populate('userId', 'name');
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
});

export default router;