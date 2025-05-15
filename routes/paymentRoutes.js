import express from "express";
import { createCheckoutSession, getPaymentStatus } from "../controllers/paymentController.js";
import { auth } from "../middlewares/auth.js";

const router = express.Router();

// Start a payment transaction
router.post("/checkout", auth, createCheckoutSession);

// Get payment status
router.get("/status/:transactionId", auth, getPaymentStatus);

export default router;
