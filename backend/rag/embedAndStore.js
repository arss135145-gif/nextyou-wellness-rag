const fs = require("fs");
const path = require("path");

// Load chunks
const chunksPath = path.join(__dirname, "chunks.json");
const chunks = JSON.parse(fs.readFileSync(chunksPath, "utf-8"));

// 🔹 Simple deterministic embedding (NO API, NO COST)
function fakeEmbedding(text) {
  const vector = new Array(128).fill(0);
  for (let i = 0; i < text.length; i++) {
    vector[i % 128] += text.charCodeAt(i);
  }
  return vector;
}

// Create embeddings
const embeddedChunks = chunks.map(chunk => ({
  ...chunk,
  embedding: fakeEmbedding(chunk.content)
}));

// Save embeddings
const outPath = path.join(__dirname, "embeddings.json");
fs.writeFileSync(outPath, JSON.stringify(embeddedChunks, null, 2));

console.log("Embeddings created:", embeddedChunks.length);
console.log("Saved to:", outPath);
