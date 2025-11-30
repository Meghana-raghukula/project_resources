import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  title: String,
  requiredSkills: [String],
  workload: { type: Number, default: 20 } // each project = 20% load
});

export default mongoose.model("Project", projectSchema);
