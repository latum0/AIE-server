// uploadRoutes.js
import express from "express";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";
import dotenv from "dotenv";

dotenv.config();

// Configure Cloudinary using the CLOUDINARY_URL environment variable.
cloudinary.config();

const router = express.Router();

// Use multer to handle parsing the incoming file.
const upload = multer();

// POST /api/upload – this route receives one file (keyed by "file") and uploads it to Cloudinary.
router.post("/", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res
      .status(400)
      .json({ success: false, message: "No file provided" });
  }

  try {
    // Optionally specify a folder for organization (e.g., "gigs").
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: "gigs" },
      (error, result) => {
        if (error) {
          return res
            .status(500)
            .json({ success: false, message: error.message });
        }
        return res
          .status(200)
          .json({ success: true, url: result.secure_url });
      }
    );

    // Pipe the file buffer to Cloudinary via a stream.
    streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
  } catch (err) {
    return res
      .status(500)
      .json({ success: false, message: "Image upload failed" });
  }
});

export default router;
