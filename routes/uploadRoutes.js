// uploadRoutes.js
import express from "express";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";
import dotenv from "dotenv";

dotenv.config();

// Automatically configure Cloudinary from process.env.CLOUDINARY_URL
cloudinary.config();

const router = express.Router();

// Use multer to handle parsing the file from the request.
const upload = multer();

// POST /api/upload route – this route receives one file keyed by "file"
router.post("/", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: "No file provided" });
  }

  // Use a stream to upload since req.file.buffer is available from multer.
  const uploadStream = cloudinary.uploader.upload_stream((error, result) => {
    if (result) {
      res.status(200).json({ success: true, url: result.secure_url });
    } else {
      res.status(500).json({ success: false, message: error.message });
    }
  });

  streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
});

export default router;
