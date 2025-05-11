import mongoose from "mongoose";

const PortfolioSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  title: String,
  description: String,
  image: String,
  tags: [String],
  date: String,
  cost: String,
  duration: String,
});

export default mongoose.model("Portfolio", PortfolioSchema);