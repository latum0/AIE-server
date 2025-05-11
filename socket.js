import express from "express";
import http from "http";
import mongoose from "mongoose";
import cors from "cors";
import { Server } from "socket.io"; // ✅ Named import

// Create Express app and HTTP server
const expressApp = express();
const server = http.createServer(expressApp);

// Configure Socket.IO
const io = new Server(server, { // ✅ Use `new Server(...)`
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

// Message Model
const messageSchema = new mongoose.Schema({
  sender: String,
  receiver: String,
  content: String,
  timestamp: { type: Date, default: Date.now },
});
const Message = mongoose.model("Message", messageSchema);

// Socket.IO Logic
io.on("connection", (socket) => {
  const username = socket.handshake.query.username;
  console.log(`User connected: ${username}`);

  if (username) {
    socket.join(username);
    console.log(`User ${username} joined`);
  }

  socket.on("sendMessage", async (message) => {
    const newMessage = new Message(message);
    await newMessage.save();
    io.to(message.receiver).emit("receiveMessage", message);
  });

  socket.on("disconnect", () => {
    console.log(`User ${username} disconnected`);
  });
});

// API Route to fetch previous messages
expressApp.get("/api/messages", async (req, res) => {
  const { user1, user2 } = req.query;
  try {
    const messages = await Message.find({
      $or: [
        { sender: user1, receiver: user2 },
        { sender: user2, receiver: user1 },
      ],
    }).sort("timestamp");
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

export { io, server };