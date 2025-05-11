import mongoose from "mongoose";

const ReviewSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  reviewerName: String,
  country: String,
  comment: String,
  rating: Number,
  date: String,
  service: String,
  price: String,
  duration: String,
});

export default mongoose.model("Review", ReviewSchema);