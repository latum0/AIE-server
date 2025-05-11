import express from "express";
import User from "../models/User.js";
import Gig from "../models/Gig.js";
import Portfolio from "../models/Portfolio.js";
import Review from "../models/Review.js";

const router = express.Router();

// Get freelancer + all related data
router.get("/freelancers/:id", async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId);
    const gigs = await Gig.find({ userId });
    const portfolio = await Portfolio.find({ userId });
    const reviews = await Review.find({ userId });

    res.json({
      user,
      gigs,
      portfolio,
      reviews,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch freelancer data" });
  }
});

export default router;