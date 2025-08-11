// backend/server.js
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ /generate route
app.post("/generate", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "Prompt is required" });
  }

  try {
    // Simulate Gemini API call
    const result = [
      { question: "What is 2 + 2?", answer: "4" },
      { question: "What is the capital of France?", answer: "Paris" }
    ];

    res.json({ result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to generate worksheet" });
  }
});

// Root endpoint for testing
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
