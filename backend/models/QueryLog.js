const mongoose = require("../db");

const QueryLogSchema = new mongoose.Schema({
  query: String,
  retrievedChunks: Array,
  answer: String,
  sources: Array,
  safetyFlag: Boolean,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("QueryLog", QueryLogSchema);
