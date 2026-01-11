Wellness RAG Micro-App – Ask Me Anything About Yoga

This project is a Retrieval-Augmented Generation (RAG) based backend micro-application that answers yoga-related questions using a curated knowledge base.
The system retrieves relevant information from stored documents and returns grounded responses instead of hallucinated answers.

The focus of this project is on RAG design, backend architecture, and safe AI behavior, as required by the assessment.

Project Overview

The application exposes a simple API endpoint that accepts user queries related to yoga and wellness.
Instead of generating answers blindly, the system retrieves relevant content from a structured knowledge base and returns answers strictly based on that retrieved context.

This approach ensures:

High factual reliability

No hallucinated responses

Explainable answers with clear sources

Architecture Overview
User Query
   |
   v
/ask API Endpoint (Express.js)
   |
   v
Retriever (Semantic / keyword-based retrieval)
   |
   v
Relevant Knowledge Chunks
   |
   v
Context-Based Answer (RAG Output)

Project Structure
nextyou-wellness-rag/
│
├── backend/
│   ├── data/
│   │   └── sample_yoga_kb.json
│   │
│   ├── rag/
│   │   ├── loadAndChunk.js
│   │   ├── embedAndStore.js
│   │   ├── retrieve.js
│   │   ├── chunks.json
│   │   └── embeddings.json
│   │
│   ├── server.js
│   ├── package.json
│   └── .env (optional)

Knowledge Base

The knowledge base consists of approximately 30 curated yoga and wellness articles, covering:

Common yoga poses (asanas)

Benefits of yoga practices

Contraindications and safety considerations

Breathing techniques (pranayama)

Beginner versus advanced practices

All content is self-written or summarized from publicly available educational sources, ensuring compliance with copyright requirements.

Chunking Strategy

Each document is split into smaller chunks to improve retrieval quality.

Metadata such as document title and chunk identifiers are preserved.

Chunked data is stored in chunks.json.

This improves retrieval accuracy and enables efficient context assembly.

Retrieval Logic

The system retrieves the most relevant chunks for a given query.

Retrieved chunks are ranked and filtered.

Only the top relevant chunks are used to form the response context.

If no relevant chunks are found, the system responds with a safe fallback message.

Safety and Hallucination Control

The system does not fabricate answers.

Responses are generated strictly from retrieved knowledge base content.

If relevant information is not available, the system clearly states that it cannot answer the query.

This makes the application suitable for wellness guidance while avoiding unsafe or misleading information.

How to Run the Project Locally
Step 1: Install dependencies
cd backend
npm install

Step 2: Start the server
node server.js


The server will start at:

http://localhost:3000

API Usage
Health Check
GET /


Response:

NextYou Wellness RAG Backend is running!

Ask a Question
curl -X POST http://localhost:3000/ask \
-H "Content-Type: application/json" \
-d '{"query":"What is Hatha Yoga?"}'

Sample Response
{
  "answer": "Hatha Yoga is a foundational practice that focuses on physical postures and breathing techniques...",
  "sources": [
    "Introduction to Hatha Yoga",
    "Benefits of Tadasana (Mountain Pose)"
  ]
}

Technologies Used

Node.js

Express.js

Custom RAG pipeline

JSON-based storage for chunks and embeddings

dotenv for environment configuration

Future Improvements

Integration with a vector database (FAISS, Pinecone, etc.)

OpenAI or other LLM-based answer generation

Frontend UI for user interaction

Advanced safety classification and feedback logging

User session memory

Author

Abdul Rehman Siddique
AI / ML and Backend Systems Enthusiast

Submission Status

Core RAG pipeline implemented

Backend API tested and functional

Safety and fallback logic implemented

Ready for assessment submission