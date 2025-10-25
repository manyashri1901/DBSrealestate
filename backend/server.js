import path from "path";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import { fileURLToPath } from "url";
import connectDB from "./config/db.js";

// Routes
import authRoutes from "./routes/authRoutes.js";
import propertyRoutes from "./routes/propertyRoutes.js";
import adminRoutes from "./routes/adminRoutes.js"; // ✅ Import admin routes

dotenv.config();

const app = express();

// ✅ ES module __dirname fix
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ CORS for frontend + admin panel
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"], // frontend & admin panel
    credentials: true,
  })
);

// ✅ JSON parsing
app.use(express.json());

// ✅ HTTP request logging in development
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// ✅ Connect to MongoDB
connectDB();

// ✅ API Routes
app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/admin", adminRoutes); // ✅ Mount admin routes

// ✅ Health check route
app.get("/", (req, res) => res.send("🏠 Real Estate Backend Running"));

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
