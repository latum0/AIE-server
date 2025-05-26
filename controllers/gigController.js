import Gig from "../models/Gig.js";

// 1. Create a new gig (protected: only authenticated users can create gigs)
export const createGig = async (req, res) => {
  try {
    // Determine the images to use.
    let imagesArray = [];
    if (req.files && req.files.length > 0) {
      imagesArray = req.files.map(file => file.path);
    } else if (req.body.images) { 
      // If images are sent in the JSON payload, make sure it’s an array.
      imagesArray = typeof req.body.images === "string"
        ? JSON.parse(req.body.images)
        : req.body.images;
    } else if (req.body.image) {
      // For a single image (if provided under a different key)
      imagesArray = typeof req.body.image === "string" ? [req.body.image] : req.body.image;
    }

    const gigData = {
      ...req.body,
      userId: req.user._id,
      images: imagesArray,
    };

    if (gigData.packages && typeof gigData.packages === "string") {
      gigData.packages = JSON.parse(gigData.packages);
    }

    const newGig = new Gig(gigData);
    const savedGig = await newGig.save();
    res.status(201).json(savedGig);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const searchCategories = async (req, res) => {
  try {
    const { query } = req.query;
    let categories;

    if (query) {
      // Create a case-insensitive regex based on the query
      const regex = new RegExp(query, "i");
      // Use the proper field "categorie"
      categories = await Gig.distinct("categorie", { categorie: { $regex: regex } });
    } else {
      // If no query, return all distinct "categorie" values
      categories = await Gig.distinct("categorie");
    }

    res.status(200).json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// 2. Update an existing gig
export const updateGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);
    if (!gig) return res.status(404).json({ message: "Gig not found" });

    if (gig.userId.toString() !== req.user._id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to update this gig" });
    }

    const updateData = { ...req.body };

    if (updateData.packages && typeof updateData.packages === "string") {
      updateData.packages = JSON.parse(updateData.packages);
    }

    if (req.files && req.files.length > 0) {
      updateData.images = req.files.map(file => file.path);
    }

    const updatedGig = await Gig.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true }
    );

    res.status(200).json(updatedGig);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 3. Delete a gig
export const deleteGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);
    if (!gig) return res.status(404).json({ message: "Gig not found" });

    if (gig.userId.toString() !== req.user._id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to delete this gig" });
    }

    await Gig.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Gig deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 4. Get details for one gig
export const getGig = async (req, res) => {
  try {
    if (!req.params.id) {
      return res.status(400).json({ message: "Gig ID not provided" });
    }

    const gig = await Gig.findById(req.params.id);
    if (!gig) return res.status(404).json({ message: "Gig not found" });

    res.status(200).json(gig);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 5. Get all gigs
export const getGigs = async (req, res) => {
  try {
    const queryObj = { ...req.query };
    const excludeFields = ["page", "limit", "sort"];
    excludeFields.forEach(field => delete queryObj[field]);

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

// 6. Get gigs by a specific freelancer
export const getGigsByFreelancer = async (req, res) => {
  try {
    const { freelancerId } = req.params;
    const gigs = await Gig.find({ userId: freelancerId });
    res.status(200).json(gigs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 7. Advanced search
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