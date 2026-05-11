import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import cookieParser from "cookie-parser";
import cors from "cors";
import { createClient } from "redis";
import { EventEmitter } from "events";

import connectDb from "./config/db.js";
import userRoutes from "./routes/user.js";

/* -------------------------------------------------------------------------- */
/*                               NODE WARNINGS FIX                            */
/* -------------------------------------------------------------------------- */
EventEmitter.defaultMaxListeners = 20;

/* -------------------------------------------------------------------------- */
/*                               PATH & ENV SETUP                             */
/* -------------------------------------------------------------------------- */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.resolve(__dirname, "../.env"),
});

/* -------------------------------------------------------------------------- */
/*                               DATABASE SETUP                               */
/* -------------------------------------------------------------------------- */
await connectDb();

/* -------------------------------------------------------------------------- */
/*                                REDIS SETUP                                 */
/* -------------------------------------------------------------------------- */
const redisUrl = process.env.REDIS_URL;

if (!redisUrl) {
  console.error("❌ REDIS_URL is missing in environment variables.");
  process.exit(1);
}

export const redisClient = createClient({ url: redisUrl });

redisClient.on("error", (err) => console.error("❌ Redis Error:", err));
redisClient.on("connect", () => console.log("✅ Redis connected successfully"));

await redisClient.connect();

/* -------------------------------------------------------------------------- */
/*                              EXPRESS APP SETUP                             */
/* -------------------------------------------------------------------------- */
const app = express();

/* --- MIDDLEWARES --- */
app.use(express.json());
app.use(cookieParser());

// Dynamic CORS configuration allowing localhost for dev and Render for production
const allowedOrigins = [
  "http://localhost:5173", 
  "https://authentication-odcode.onrender.com",
  process.env.CLIENT_URL
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  })
);

/* -------------------------------------------------------------------------- */
/*                                 API ROUTES                                 */
/* -------------------------------------------------------------------------- */
app.use("/api/v1", userRoutes);

/* -------------------------------------------------------------------------- */
/*                             FRONTEND (SPA) SERVING                         */
/* -------------------------------------------------------------------------- */
app.use(express.static(path.join(__dirname, "../Frontend/dist")));

app.use((req, res) => {
  res.sendFile(path.join(__dirname, "../Frontend/dist/index.html"));
});

/* -------------------------------------------------------------------------- */
/*                                SERVER START                                */
/* -------------------------------------------------------------------------- */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
