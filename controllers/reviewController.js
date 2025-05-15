// controllers/reviewController.js
import Review from "../models/Review.js";

// POST /api/reviews – Submit a new review for a freelancer’s service
export const createReview = async (req, res) => {
  try {
    const { freelancerId, rating, comment } = req.body;
    const clientId = req.user._id; // Assumes authentication middleware sets req.user

    // Validation: Ensure required fields are provided
    if (!freelancerId || !rating || !comment) {
      return res.status(400).json({ message: "Please provide freelancerId, rating, and comment" });
    }

    const review = new Review({
      freelancerId,
      clientId,
      rating,
      comment,
    });

    const savedReview = await review.save();
    res.status(201).json(savedReview);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/reviews/:freelancerId – Retrieve reviews for a specific freelancer
export const getReviewsForFreelancer = async (req, res) => {
  try {
    const { freelancerId } = req.params;
    // Find reviews where the freelancerId matches
    const reviews = await Review.find({ freelancerId }).populate("clientId", "name email");
    res.status(200).json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/reviews/:reviewId – Update a review
export const updateReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { rating, comment } = req.body;

    const review = await Review.findById(reviewId);
    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    // Only allow the client who created the review to update it
    if (review.clientId.toString() !== req.user._id) {
      return res.status(403).json({ message: "Not authorized to update this review" });
    }

    // Update fields if provided
    if (rating) review.rating = rating;
    if (comment) review.comment = comment;

    const updatedReview = await review.save();
    res.status(200).json(updatedReview);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/reviews/:reviewId – Delete a review
export const deleteReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const review = await Review.findById(reviewId);
    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    // Only allow the client who created the review to delete it
    if (review.clientId.toString() !== req.user._id) {
      return res.status(403).json({ message: "Not authorized to delete this review" });
    }

    await Review.findByIdAndDelete(reviewId);
    res.status(200).json({ message: "Review deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
