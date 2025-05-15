import mongoose from "mongoose";
const { Schema, model } = mongoose;

const disputeSchema = new Schema({
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Order",
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  resolution: {
    type: String,
    default: "pending", // e.g., "pending", "approved", "refunded"
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default model("Dispute", disputeSchema);
