const fs = require("fs");
const path = require("path");

fs.writeFileSync(
  path.join(__dirname, "chunks.json"),
  JSON.stringify(allChunks, null, 2)
);
