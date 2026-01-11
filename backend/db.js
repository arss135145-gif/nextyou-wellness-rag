const mongoose = require("mongoose");

if (!process.env.MONGO_URI) {
  console.error("❌ MONGO_URI is missing. Check .env file.");
  process.exit(1);
}

mongoose.connect(process.env.MONGO_URI);

const db = mongoose.connection;

db.on("error", err => {
  console.error("MongoDB connection error:", err);
});

db.once("open", () => {
  console.log("✅ MongoDB Atlas connected");
});

module.exports = mongoose;
