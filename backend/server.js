require("dotenv").config();

const express = require("express");
const retrieve = require("./rag/retrieve");

// 🔹 MongoDB setup
require("./db"); // connects to MongoDB
const QueryLog = require("./models/QueryLog");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.send("NextYou Wellness RAG Backend is running!");
});

app.post("/ask", async (req, res) => {
  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ error: "Query missing" });
    }

    // 🔹 Retrieve relevant chunks (NO OpenAI call)
    const results = retrieve(query);

    // If nothing found
    if (results.length === 0) {
      await QueryLog.create({
        query,
        retrievedChunks: [],
        answer: "No relevant information found",
        sources: [],
        safetyFlag: false
      });

      return res.json({
        answer: "I could not find relevant information in the knowledge base.",
        sources: []
      });
    }

    // 🔹 Build context from top chunks
    const context = results
      .slice(0, 2)
      .map(r => r.content)
      .join("\n\n");

    // 🔹 Save interaction to MongoDB
    await QueryLog.create({
      query,
      retrievedChunks: results.slice(0, 2),
      answer: context,
      sources: results.map(r => r.title),
      safetyFlag: false
    });

    // 🔹 Return response
    res.json({
      answer: context,
      sources: results.map(r => r.title)
    });

  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
