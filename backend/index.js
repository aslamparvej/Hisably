import cors from "cors";
import dotenv from "dotenv";
import express from "express";

import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import storeRoutes from "./routes/store.routes.js";

dotenv.config();
const app = express();

app.use(express.json());

// Handle Cors
const allowedOrigins = [
  "http://localhost:3000", // Local web
  "http://192.168.0.108:5000", // Local backend
  "http://localhost:8081", // Expo (if needed)
  "exp://192.168.1.10:8081", // Expo development (optional)
  "https://hisably.yourdomain.com", // Production web
  "https://www.hisably.yourdomain.com",
];
app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"],
    credentials: true,
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "X-Requested-With",
      "device-remember-token",
      "Access-Control-Allow-Origin",
      "Origin",
      "Accept",
    ],
  }),
);

// Test route
app.get("/", (req, res) => {
  res.status(200).json({ message: "Hisably Server is running! on " + process.env.NODE_ENV + " mode" });
});

// Auth Routes
app.use("/api/auth", authRoutes);

// Product Routes
app.use("/api/product", productRoutes);

// Store Routes
app.use("/api/store", storeRoutes);

// Handle error for unsupported routes
app.use((req, res, next) => {
  res.status(404).json({ message: "Route not found" });
});

// Handle error for server errors
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Internal Server Error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  connectDB();
  console.log(
    `Server running on PORT: ${PORT} and connected to DB on ${process.env.NODE_ENV} mode`,
  );
});
