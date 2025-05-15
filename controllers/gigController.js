// src/controllers/gigController.js
import Gig from "../models/Gig.js";

// 1. Create a new gig (protected: only authenticated users can create gigs)
export const createGig = async (req, res) => {
  try {
    // req.file contains information returned by Cloudinary (if an image was uploaded)
    const imageUrl = req.file ? req.file.path : null; // Cloudinary returns the secure URL in req.file.path

    // Create new Gig including the image URL
    const newGig = new Gig({ 
      ...req.body, 
      userId: req.user._id,
      image: imageUrl,
    });

    const savedGig = await newGig.save();
    res.status(201).json(savedGig);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// 2. Update an existing gig (protected: only gig owner or admin can update)
export const updateGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);
    if (!gig) return res.status(404).json({ message: "Gig not found" });

    // Check ownership: Only the owner or an admin can update the gig
    if (gig.userId.toString() !== req.user._id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to update this gig" });
    }

    const updatedGig = await Gig.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    res.status(200).json(updatedGig);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 3. Delete a gig (protected: only gig owner or admin can delete)
export const deleteGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);
    if (!gig) return res.status(404).json({ message: "Gig not found" });

    // Check ownership or admin status
    if (gig.userId.toString() !== req.user._id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to delete this gig" });
    }

    await Gig.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Gig deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 4. Get details for one gig (public endpoint)
export const getGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);
    if (!gig) return res.status(404).json({ message: "Gig not found" });
    res.status(200).json(gig);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// 5. Get all gigs (basic filtering; public endpoint)
export const getGigs = async (req, res) => {
  try {
    const queryObj = { ...req.query };
    const excludeFields = ['page', 'limit', 'sort'];
    excludeFields.forEach((field) => delete queryObj[field]);

    if (queryObj.title) {
      queryObj.title = { $regex: queryObj.title, $options: "i" };
    }
    if (queryObj.minRating) {
      queryObj.rating = { $gte: Number(queryObj.minRating) };
      delete queryObj.minRating;
    }
    const gigs = await Gig.find(queryObj);
    res.status(200).json(gigs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 6. Get gigs by a specific freelancer (public endpoint)
export const getGigsByFreelancer = async (req, res) => {
  try {
    const { freelancerId } = req.params;
    const gigs = await Gig.find({ userId: freelancerId });
    res.status(200).json(gigs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 7. Advanced search: filtering, sorting, pagination (public endpoint)
export const searchGigs = async (req, res) => {
  try {
    const { search, minRating, sortBy, limit = 10, page = 1 } = req.query;
    const filter = {};
    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }
    if (minRating) {
      filter.rating = { $gte: Number(minRating) };
    }
    let sortOptions = {};
    if (sortBy) {
      const [field, order] = sortBy.split(":");
      sortOptions[field] = order === "asc" ? 1 : -1;
    }
    const gigs = await Gig.find(filter)
      .sort(sortOptions)
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));
    res.status(200).json(gigs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
