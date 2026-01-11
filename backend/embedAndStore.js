require("dotenv").config();
const fs = require("fs");
const path = require("path");
const faiss = require("faiss-node");
const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Load chunks created earlier
const chunksPath = path.join(__dirname, "chunks.json");
const chunks = JSON.parse(fs.readFileSync(chunksPath, "utf-8"));

async function embedChunks() {
  const embeddings = [];

  for (let chunk of chunks) {
    const response = await client.embeddings.create({
      model: "text-embedding-3-small",
      input: chunk.content
    });

    embeddings.push({
      id: chunk.chunkId,
      vector: response.data[0].embedding,
      metadata: {
        title: chunk.title,
        docId: chunk.docId,
        content: chunk.content
      }
    });
  }

  // Create FAISS index
  const dimension = embeddings[0].vector.length;
  const index = new faiss.IndexFlatL2(dimension);

  const vectors = embeddings.map(e => e.vector);
  index.add(vectors);

  // Save index & metadata
  fs.writeFileSync(
    path.join(__dirname, "faiss.index"),
    Buffer.from(index.serialize())
  );

  fs.writeFileSync(
    path.join(__dirname, "metadata.json"),
    JSON.stringify(embeddings, null, 2)
  );

  console.log(`✅ Stored ${embeddings.length} embeddings in FAISS`);
}

embedChunks();
