import express from "express";
import multer from "multer";
import {
  addProperty,
  getProperties,
  getProperty,
  updateProperty,
  deleteProperty,
} from "../controllers/propertyController.js";
import { verifyAdmin } from "../middleware/adminAuth.js";

const router = express.Router();

// Multer config for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// --- PUBLIC ROUTES ---
router.get("/", getProperties);      // List all properties
router.get("/:id", getProperty);     // Get single property

// --- ADMIN ROUTES ---
router.post("/", verifyAdmin, upload.single("image"), addProperty);        // Add property
router.put("/:id", verifyAdmin, upload.single("image"), updateProperty);   // Update property
router.delete("/:id", verifyAdmin, deleteProperty);                         // Delete property

export default router;
