// routes/conversationRoutes.js
import express from "express";
import { createConversation } from "../controllers/conversationController.js";
import {  findConversation , getConversations } from "../controllers/conversationController.js";
import { auth } from "../middlewares/auth.js";

const router = express.Router();

// This route will handle POST requests to /api/conversations
router.get("/", auth, getConversations);
router.get("/find/:firstUserId/:secondUserId", findConversation);
router.post("/", createConversation);

// You can add more routes for GET (to fetch conversations), etc.

export default router;