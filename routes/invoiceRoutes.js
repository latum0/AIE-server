import express from "express";
import { getInvoices, getInvoiceById, generateInvoice,createInvoice } from "../controllers/invoiceController.js";
import { auth } from "../middlewares/auth.js";

const router = express.Router();

// Get all invoices for the authenticated user
router.get("/", auth, getInvoices);

// Get a specific invoice by ID
router.get("/:invoiceId", auth, getInvoiceById);
router.post("/", auth, createInvoice);
// Generate an invoice after payment
router.post("/generate", auth, generateInvoice);
export default router;
