// models/Problem.js
const mongoose = require("mongoose");

const problemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    code: { type: String, required: true },
    language: { type: String, required: true },
    topic: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Problem", problemSchema);