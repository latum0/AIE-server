import stripe from "../config/stripe.js";

// 1. Initiate a Payment Transaction
export const createCheckoutSession = async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Invalid payment request" });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      success_url: `${process.env.CLIENT_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/payment-cancel`,
      line_items: items.map((item) => ({
        price_data: {
          currency: "usd",
          product_data: {
            name: item.name,
          },
          unit_amount: item.price * 100, // Stripe expects price in cents
        },
        quantity: item.quantity || 1,
      })),
    });

    res.status(201).json({ sessionId: session.id, url: session.url });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 2. Retrieve Payment Status
export const getPaymentStatus = async (req, res) => {
  try {
    const { transactionId } = req.params;

    const session = await stripe.checkout.sessions.retrieve(transactionId);

    res.status(200).json({
      status: session.payment_status,
      amount_total: session.amount_total / 100, // Convert back to dollars
      currency: session.currency,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
