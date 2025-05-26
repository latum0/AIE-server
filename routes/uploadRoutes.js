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

// Change from upload.single(...) to upload.array("file", 10) to allow up to 10 files.
const upload = multer();

router.post("/", upload.array("file", 10), async (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ success: false, message: "No file provided" });
  }

  try {
    // For each file, upload to Cloudinary and collect the secure URLs.
    const uploadPromises = req.files.map(file =>
      new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "gigs" },
          (error, result) => {
            if (error) {
              reject(error);
            } else {
              resolve(result.secure_url);
            }
          }
        );
        streamifier.createReadStream(file.buffer).pipe(stream);
      })
    );
    
    const urls = await Promise.all(uploadPromises);
    return res.status(200).json({ success: true, urls });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
