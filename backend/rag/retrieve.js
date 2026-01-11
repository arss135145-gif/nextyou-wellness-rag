const fs = require("fs");
const path = require("path");

const chunksPath = path.join(__dirname, "chunks.json");
const chunks = JSON.parse(fs.readFileSync(chunksPath, "utf-8"));

function retrieve(query) {
  const q = query.toLowerCase();

  // match ANY keyword from query
  const keywords = q.replace("?", "").split(" ");

  return chunks
    .filter(chunk =>
      keywords.some(word =>
        chunk.content.toLowerCase().includes(word)
      )
    )
    .slice(0, 3);
}

module.exports = retrieve;
