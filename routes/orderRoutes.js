import express from "express";
import {
  createOrder,
  updateOrderStatus,
  getUserOrders,
  getOrderById,
  deleteOrder,
  getOrdersByFreelancer
} from "../controllers/orderController.js";
import { auth } from "../middlewares/auth.js";

const router = express.Router();

// Protected routes (require authentication)
router.post("/", auth, createOrder); // Buyer places an order
router.put("/:id/status", auth, updateOrderStatus); // Buyer or seller updates order status
router.get("/", auth, getUserOrders); // Fetch orders for authenticated user
router.get("/:id", auth, getOrderById); // Get single order details
router.delete("/:id", auth, deleteOrder); // Buyer or seller deletes order
router.get("/freelancer/:freelancerId", auth, getOrdersByFreelancer);

export default router;
