const fs = require("fs");
const path = require("path");

// Load dataset
const dataPath = path.join(__dirname, "../../data/sample_yoga_kb.json");
const documents = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

// Chunk text
function chunkText(text, chunkSize = 300) {
  const words = text.split(" ");
  const chunks = [];

  for (let i = 0; i < words.length; i += chunkSize) {
    chunks.push(words.slice(i, i + chunkSize).join(" "));
  }
  return chunks;
}

// Create chunks
function createChunks(docs) {
  const allChunks = [];

  docs.forEach(doc => {
    const textChunks = chunkText(doc.content);

    textChunks.forEach((chunk, index) => {
      allChunks.push({
        chunkId: `${doc.id}_chunk_${index}`,
        docId: doc.id,
        title: doc.title,
        content: chunk
      });
    });
  });

  return allChunks;
}

// RUN
const chunks = createChunks(documents);

// SAVE to disk ✅
const outPath = path.join(__dirname, "chunks.json");
fs.writeFileSync(outPath, JSON.stringify(chunks, null, 2));

console.log("Total chunks created:", chunks.length);
console.log("Saved to:", outPath);
console.log("Sample chunk:", chunks[0]);
