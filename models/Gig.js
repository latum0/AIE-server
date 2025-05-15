// src/models/Gig.js
import mongoose from "mongoose";

const GigSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  title: String,
  image: { type: String },
  price: String,
  rating: Number,
});

export default mongoose.model("Gig", GigSchema);
