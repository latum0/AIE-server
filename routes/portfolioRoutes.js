import express from "express";
import Portfolio from "../models/Portfolio.js";

const router = express.Router();

// Get all portfolios
router.get("/api/portfolio", async (req, res) => {
  try {
    const portfolioItems = await Portfolio.find().populate('userId', 'name');
    res.json(portfolioItems);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch portfolio items" });
  }
});

export default router;