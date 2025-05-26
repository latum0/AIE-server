import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  gigId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Gig",
    required: true,
  },
  buyerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  price: { 
    type: Number, 
    required: true 
  },
  status: {
    type: String,
    enum: ["pending" , "accepted" ,  "in-progress", "completed", "cancelled"],
    default: "pending",
  },
  // Added fields for front end display:
  clientName: {
    type: String,
    required: true,
  },
  clientEmail: {
    type: String,
    required: true,
  },
  serviceTitle: {
    type: String,
    required: true,
  },
  serviceCategory: {
    type: String,
    // Not all gigs may have a category; you may leave it optional.
    required: false,
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
});

const Order = mongoose.model("Order", OrderSchema);
export default Order;
