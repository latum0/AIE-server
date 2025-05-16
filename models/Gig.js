import mongoose from "mongoose";

// Define the package schema for basic, standard, and premium tiers
const PackageSchema = new mongoose.Schema({
  price: { type: Number, required: true },
  description: { type: String, required: true },
  includedServices: [{ type: String, required: true }]
});

const GigSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: { type: String, required: true },
    // Added a general description field for the gig
    description: { type: String, required: true },
    // Changed from a single image to an array of images; at least one image is required
    images: {
      type: [String],
      required: true,
    },
    rating: { type: Number, default: 0 },
    // Each gig has three distinct packages: basic, standard, and premium
    packages: {
      basic: { type: PackageSchema, required: true },
      standard: { type: PackageSchema, required: true },
      premium: { type: PackageSchema, required: true },
    },
  },
  { timestamps: true }
);

export default mongoose.model("Gig", GigSchema);