import Invoice from "../models/Invoice.js";
import Order from "../models/Order.js";

// GET /api/invoices – List all invoices for a user
export const getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find({
      $or: [{ buyerId: req.user._id }, { sellerId: req.user._id }],
    }).populate("orderId buyerId sellerId");

    res.status(200).json(invoices);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/invoices/:invoiceId – Get details of a specific invoice
export const getInvoiceById = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.invoiceId).populate("orderId buyerId sellerId");

    if (!invoice) return res.status(404).json({ message: "Invoice not found" });

    res.status(200).json(invoice);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/invoices/generate – Create an invoice (automatically triggered after payment)
export const generateInvoice = async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    const invoice = new Invoice({
      orderId: order._id,
      buyerId: order.buyerId,
      sellerId: order.sellerId,
      amount: order.price,
      status: "paid",
    });

    const savedInvoice = await invoice.save();
    res.status(201).json(savedInvoice);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// Add to invoiceController.js
export const createInvoice = async (req, res) => {
  try {
    const { orderId, buyerId, sellerId, amount } = req.body;

    const invoice = new Invoice({
      orderId,
      buyerId,
      sellerId,
      amount,
      status: "pending", // Default status for new invoices
    });

    const savedInvoice = await invoice.save();
    res.status(201).json(savedInvoice);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};