// controllers/dashboardController.js
import Order from "../models/Order.js";
import Invoice from "../models/Invoice.js";
import User from "../models/User.js";

// GET /api/dashboard/freelancer
// Retrieves dashboard analytics for a freelancer

/**
 * for freelancer
 *  "totalOrders": 0,
    "totalRevenue": 0,
    "recentOrders": []
*/
export const getFreelancerDashboard = async (req, res) => {
  try {
    const freelancerId = req.user._id;

    // Count total orders where the freelancer is the seller
    const totalOrders = await Order.countDocuments({ sellerId: freelancerId });

    // Calculate total revenue by summing amounts from paid invoices
    const revenueAgg = await Invoice.aggregate([
      { $match: { sellerId: freelancerId, status: "paid" } },
      { $group: { _id: null, totalRevenue: { $sum: "$amount" } } }
    ]);
    const totalRevenue = revenueAgg[0] ? revenueAgg[0].totalRevenue : 0;

    // Fetch the most recent 5 orders for quick review
    const recentOrders = await Order.find({ sellerId: freelancerId })
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      totalOrders,
      totalRevenue,
      recentOrders,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/dashboard/admin
// Retrieves dashboard analytics for administrators
/**
 * for admin
 *  "totalOrders": 0,
    "totalRevenue": 0,
    "recentOrders": []
*/
export const getAdminDashboard = async (req, res) => {
  try {
    // Total transactions: count of all paid invoices.
    const totalTransactions = await Invoice.countDocuments({ status: "paid" });

    // Total revenue from all paid invoices.
    const revenueAgg = await Invoice.aggregate([
      { $match: { status: "paid" } },
      { $group: { _id: null, totalRevenue: { $sum: "$amount" } } }
    ]);
    const totalRevenue = revenueAgg[0] ? revenueAgg[0].totalRevenue : 0;

    // Total registered users
    const totalUsers = await User.countDocuments();

    // Total disputes: assuming orders with status "dispute" mark a disputed order.
    const totalDisputes = await Order.countDocuments({ status: "dispute" });

    res.status(200).json({
      totalTransactions,
      totalRevenue,
      totalUsers,
      totalDisputes,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
