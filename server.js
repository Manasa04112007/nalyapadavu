import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import adminRoutes from "./routes/admin.js";
import galleryRoutes from "./routes/galleryRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";

dotenv.config();

const app = express();

/* =======================
   🔹 CHANGE #1 (UPDATED CORS)
   ======================= */
app.use(
  cors({
    origin: "*", // allow all origins (important for Vercel)
  })
);

app.use(express.json());

/* =======================
   🔹 CHANGE #2 (NEW ROOT ROUTE)
   ======================= */
app.get("/", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "🚀 Nalyapadavu Backend is running successfully!",
  });
});

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

app.use("/api/admin", adminRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/events", eventRoutes);

/* =======================
   🔹 OPTIONAL: Custom 404 handler
   ======================= */
app.use((req, res) => {
  res.status(404).json({
    error: "❌ Route not found",
  });
});

/* =======================
   🔹 CHANGE #3 (PORT FIX FOR VERCEL)
   ======================= */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);