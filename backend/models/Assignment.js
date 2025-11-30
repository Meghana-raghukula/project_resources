const mongoose = require("mongoose");

const AssignmentSchema = new mongoose.Schema({
  employee: { type: String, required: true },
  project: { type: String, required: true },
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Assignment", AssignmentSchema);
