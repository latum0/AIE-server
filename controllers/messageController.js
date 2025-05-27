// controllers/messageController.js
import Message from "../models/Message.js";

// POST /api/messages – Create a new message (or conversation)
export const createMessage = async (req, res) => {
  try {
    const { conversationId, text, sender } = req.body;
    
    if (!conversationId || !text) {
      return res.status(400).json({ message: "conversationId and text are required" });
    }
    
    // Use the authenticated user if available, otherwise fallback to sender provided in the request body.
    const senderId = req.user ? req.user._id : sender;
    if (!senderId) {
      return res.status(400).json({ message: "Sender is required" });
    }
    
    const message = new Message({
      conversationId,
      sender: senderId,
      text,
    });
    
    const savedMessage = await message.save();
    res.status(201).json(savedMessage);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/messages/:conversationId – Retrieve messages in a conversation
export const getMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const messages = await Message.find({ conversationId }).sort({ createdAt: 1 });
    res.status(200).json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/messages/:messageId – Delete a message
export const deleteMessage = async (req, res) => {
  try {
    const { messageId } = req.params;
    const message = await Message.findById(messageId);
    
    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }
    
    // Optionally, only allow the sender to delete the message
    if (message.sender.toString() !== req.user._id) {
      return res.status(403).json({ message: "Not authorized to delete this message" });
    }
    
    await Message.findByIdAndDelete(messageId);
    res.status(200).json({ message: "Message deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
