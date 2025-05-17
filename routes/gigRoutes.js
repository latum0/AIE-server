import express from "express";
import multer from "multer";
import {
  createGig,
  updateGig,
  deleteGig,
  getGig,
  getGigs,
  getGigsByFreelancer,
  searchGigs,
} from "../controllers/gigController.js";
import { auth } from "../middlewares/auth.js";

const router = express.Router();

// Create a simple multer instance. You can later configure storage if needed.
const upload = multer();

// Attach multer middleware to parse multipart/form-data on this route
router.post("/", auth, upload.any(), createGig);

router.put("/:id", auth, upload.any(), updateGig);
router.delete("/:id", auth, deleteGig);

// Public endpoints
router.get("/freelancer/:freelancerId", getGigsByFreelancer);
router.get("/search", searchGigs);
router.get("/", getGigs);
router.get("/:id", getGig);

export default router;
