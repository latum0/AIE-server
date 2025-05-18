import express from "express";
import {handleStripeWebhook, getInvoices, getInvoiceById, generateInvoice,createInvoice,createCheckoutSession } from "../controllers/invoiceController.js";
import { auth } from "../middlewares/auth.js";
 
const router = express.Router();

// Get all invoices for the authenticated user
router.get("/", auth, getInvoices);

// Get a specific invoice by ID
router.get("/:invoiceId", auth, getInvoiceById);
router.post("/", auth, createInvoice);
// Generate an invoice after payment
router.post("/generate", auth, generateInvoice);
router.post('/createCheckoutSession', auth, createCheckoutSession);
router.post('/webhook', express.raw({type: 'application/json'}), handleStripeWebhook);
export default router;
