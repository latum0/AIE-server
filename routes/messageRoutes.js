// routes/messageRoutes.js
import express from "express";
import { createMessage, getMessages, deleteMessage } from "../controllers/messageController.js";
import { auth } from "../middlewares/auth.js";  // Ensure you have an auth middleware

const router = express.Router();

// Create a new message
router.post("/", auth, createMessage);

// Retrieve messages in a specific conversation
router.get("/:conversationId", auth, getMessages);

// Delete a specific message
router.delete("/:messageId", auth, deleteMessage);

export default router;
