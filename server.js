// server.js (or app.js)
import dotenv from 'dotenv';
dotenv.config(); // Load environment variables immediately!

import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import session from 'express-session';
import passport from './config/passport.js'; // Import Passport configuration

import connectDB from './config/db.js';

// Import routes
import authRoutes from './routes/authRoutes.js';
import googleAuthRoutes from './routes/googleAuthRoutes.js'; // Google OAuth routes
import userRoutes from './routes/userRoutes.js';
import gigRoutes from './routes/gigRoutes.js';
import orderRoutes from "./routes/orderRoutes.js";
import messageRoutes from './routes/messageRoutes.js';
import paymentRoutes from "./routes/paymentRoutes.js";
import invoiceRoutes from "./routes/invoiceRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import uploadRoutes from './routes/uploadRoutes.js';

import conversationRoutes from "./routes/conversationRoutes.js";
// **********************************************
// IMPORTANT: If you're using Cloudinary with CLOUDINARY_URL,
// ensure that your .env file contains:
// CLOUDINARY_URL=cloudinary://API_KEY:API_SECRET@CLOUD_NAME
// The Cloudinary configuration file (e.g., src/config/cloudinary.js) 
// will automatically pick up these details via cloudinary.config().
// **********************************************

const app = express();

// Middlewares
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(cookieParser());
app.use(express.json());

// Set up session middleware (required for Passport sessions)
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'defaultsecret',
    resave: false,
    saveUninitialized: false,
  })
);

// Initialize Passport middleware and sessions
app.use(passport.initialize());
app.use(passport.session());

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/auth', googleAuthRoutes);
app.use('/api/users', userRoutes);
app.use('/api/gigs', gigRoutes);
app.use('/api/upload', uploadRoutes);
app.use("/api/orders", orderRoutes);
app.use('/api/messages', messageRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/conversations", conversationRoutes);

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
  });
});
