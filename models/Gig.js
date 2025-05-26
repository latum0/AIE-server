import mongoose from "mongoose";

// Define the package schema for basic, standard, and premium tiers.
// We now make fields optional and provide defaults.
const PackageSchema = new mongoose.Schema({
  price: { type: Number, required: false, default: 0 },
  description: { type: String, required: false, default: "" },
  includedServices: { type: [String], required: false, default: [] }
});

const GigSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: { type: String, required: true },
    // Description is now optional.
    description: { type: String, required: false, default: "" },
    // Adding a category field.
    category: { type: String, required: false, default: "" },
    // images are no longer required and default to an empty array.
    images: {
      type: [String],
      required: false,
      default: []
    },
    rating: { type: Number, default: 0 },
    // Each gig has three distinct packages: basic, standard, and premium.
    packages: {
      basic: {
        type: PackageSchema,
        required: false,
        default: { price: 0, description: "", includedServices: [] }
      },
      standard: {
        type: PackageSchema,
        required: false,
        default: { price: 0, description: "", includedServices: [] }
      },
      premium: {
        type: PackageSchema,
        required: false,
        default: { price: 0, description: "", includedServices: [] }
      },
    },
  },
  { timestamps: true }
);

export default mongoose.model("Gig", GigSchema);
