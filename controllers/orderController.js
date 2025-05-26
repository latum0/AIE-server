import Order from "../models/Order.js";
import Gig from "../models/Gig.js";

export const createOrder = async (req, res) => {
  try {
    // Destructure all required fields from the request body.
    const {
      gigId,
      sellerId,
      price,
      clientName,
      clientEmail,
      serviceTitle,
      serviceCategory, // optional: you can send it in the payload if available
      message, // optional: may be empty or omitted
    } = req.body;

    // Get the buyer's ID from the authentication middleware
    const buyerId = req.user._id;

    // Create a new order document including the extra fields.
    const order = new Order({
      gigId,
      buyerId,
      sellerId,
      price,
      clientName,
      clientEmail,
      serviceTitle,
      serviceCategory,
      message,
      status: "pending",
    });

    const savedOrder = await order.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// 2. Update order status (Only buyer or seller can change status)
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ message: "Order not found" });

    // Only allow buyer or seller to update the order
    if (order.buyerId.toString() !== req.user._id && order.sellerId.toString() !== req.user._id) {
      return res.status(403).json({ message: "Not authorized to update this order" });
    }

    order.status = status;
    const updatedOrder = await order.save();
    res.status(200).json(updatedOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 3. Get orders for a specific user (buyer or seller)
export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      $or: [{ buyerId: req.user._id }, { sellerId: req.user._id }],
    }).populate("gigId");

    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getOrdersByFreelancer = async (req, res) => {
  try {
    const freelancerId = req.params.freelancerId;

    // Find all gigs owned by this freelancer
    const gigs = await Gig.find({ userId: freelancerId }).select("_id");
    const gigIds = gigs.map(g => g._id);

    // Find all orders where gigId is in the list
    const orders = await Order.find({ gigId: { $in: gigIds } }).populate("gigId");

    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 4. Get a single order by ID
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("gigId");

    if (!order) return res.status(404).json({ message: "Order not found" });

    res.status(200).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 5. Delete an order (Only buyer or seller can delete)
export const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ message: "Order not found" });

    if (order.buyerId.toString() !== req.user._id && order.sellerId.toString() !== req.user._id) {
      return res.status(403).json({ message: "Not authorized to delete this order" });
    }

    await Order.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Order deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
