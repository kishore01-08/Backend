import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import courser from "./routes/courser.js";
import chatr from "./routes/chatr.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Default route
app.get("/", (req, res) => {
  res.send("✅ ProjectPath AI Backend is Live");
});

// Use routes
app.use("/api", courser);
app.use("/api", chatr);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
