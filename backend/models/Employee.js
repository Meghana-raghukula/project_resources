import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  name: String,
  skills: [String],
  workload: { type: Number, default: 0 }, // % workload
  assignedProjects: [{ type: mongoose.Schema.Types.ObjectId, ref: "Project" }]
});

export default mongoose.model("Employee", employeeSchema);
