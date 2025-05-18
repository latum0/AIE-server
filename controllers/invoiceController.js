import Invoice from "../models/Invoice.js";
import Order from "../models/Order.js";
import Stripe from 'stripe';

// Initialize Stripe with your secret key from your .env file
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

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
export const createCheckoutSession = async (req, res) => {
  try {
    const { items, orderId, buyerId, sellerId } = req.body;

    if (!items || !Array.isArray(items) || !orderId) {
      return res.status(400).json({ message: "Invalid request data. Order ID is required." });
    }

    // Format items for Stripe
    const line_items = items.map((item) => ({
      price_data: {
        currency: "eur",
        product_data: { name: item.name },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: `http://localhost:5173/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `http://localhost:5173/cancel`,
      metadata: {
        orderId, 
        buyerId, 
        sellerId
      }
    });

    res.status(200).json({ url: session.url });
  } catch (error) {
    console.error("⚠️ Stripe session error:", error);
    res.status(500).json({ 
      message: "Error creating checkout session",
      error: error.message
    });
  }
};
export const handleStripeWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the checkout.session.completed event
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    
    // Mettre à jour la facture
    await Invoice.findOneAndUpdate(
      { orderId: session.metadata.orderId },
      { status: 'paid' }
    );
  }

  res.json({ received: true });
};