// controllers/conversationController.js
import Conversation from "../models/Conversation.js";

export const createConversation = async (req, res) => {
  try {
    const { members } = req.body; // Expect an array of user IDs
    if (!members || !Array.isArray(members) || members.length < 2) {
      return res.status(400).json({ message: "Two or more member IDs are required." });
    }

    // Optionally, check if a conversation between these two users already exists
    // (if that's part of your logic)

    const newConversation = new Conversation({ members });
    const savedConversation = await newConversation.save();
    res.status(201).json(savedConversation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const findConversation = async (req, res) => {
  try {
    const { firstUserId, secondUserId } = req.params;
    const conversation = await Conversation.findOne({
      members: { $all: [firstUserId, secondUserId] }
    });
    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found" });
    }
    res.status(200).json(conversation);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// controllers/conversationController.js
export const getConversations = async (req, res) => {
  try {
    // The auth middleware should attach req.user so that we can access the authenticated user's ID.
    const userId = req.user && req.user._id;
    if (!userId) {
      // If no user id is available, return a 400 error.
      return res.status(400).json({ message: "User ID is required" });
    }
    
    // Fetch all conversations where the authenticated user is a member.
    // This query returns all documents where the userId is found in the members array.
    const conversations = await Conversation.find({
      members: { $in: [userId] }
    }).sort({ updatedAt: -1 });
    
    res.status(200).json(conversations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
