// controllers/adminController.js
import User from "../models/User.js";
import Gig from "../models/Gig.js";
import Order from "../models/Order.js";
import Invoice from "../models/Invoice.js";
import Dispute from "../models/Dispute.js";

// GET /api/admin/users – Retrieve and manage user accounts
export const getUsers = async (req, res) => {
  try {
    // Retrieve all users (you might later filter or paginate)
    const users = await User.find({});
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/services – Moderate published services
export const getServices = async (req, res) => {
  try {
    // Retrieve all services (assuming your Gig model holds the service details)
    const services = await Gig.find({});
    res.status(200).json(services);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/admin/disputes – Manage dispute cases (record a dispute)
export const createDispute = async (req, res) => {
  try {
    const { orderId, description, resolution } = req.body;
    // Create a new dispute case (resolution can be updated later)
    const dispute = new Dispute({
      orderId,
      description,
      resolution: resolution || "pending",
    });
    const savedDispute = await dispute.save();
    res.status(201).json(savedDispute);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/admin/reports – Generate and view financial or activity reports
export const getReports = async (req, res) => {
  try {
    // Total transactions: count of all paid invoices
    const totalTransactions = await Invoice.countDocuments({ status: "paid" });
    // Total revenue from all paid invoices
    const revenueAgg = await Invoice.aggregate([
      { $match: { status: "paid" } },
      { $group: { _id: null, totalRevenue: { $sum: "$amount" } } },
    ]);
    const totalRevenue = revenueAgg[0] ? revenueAgg[0].totalRevenue : 0;
    // Total orders placed on the platform
    const totalOrders = await Order.countDocuments();
    // Total dispute cases recorded
    const totalDisputes = await Dispute.countDocuments();
    // Total registered users
    const totalUsers = await User.countDocuments();
    
    res.status(200).json({
      totalTransactions,
      totalRevenue,
      totalOrders,
      totalDisputes,
      totalUsers,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
