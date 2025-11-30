import express from "express";
import Employee from "../models/Employee.js";
import Project from "../models/Project.js";

const router = express.Router();

// Assign Project
router.post("/", async (req, res) => {
  const { employeeId, projectId } = req.body;

  const employee = await Employee.findById(employeeId);
  const project = await Project.findById(projectId);

  // Add project workload
  const newWorkload = employee.workload + project.workload;

  if (newWorkload > 100) {
    return res.json({
      status: "overload",
      overloadEmployee: employee.name,
      message: "Employee overloaded!",
    });
  }

  employee.workload = newWorkload;
  employee.assignedProjects.push(project._id);

  await employee.save();

  // Underload Recommendation (<50%)
  const allEmployees = await Employee.find();
  const underloaded = allEmployees.filter(emp => emp.workload < 50);

  res.json({
    status: "assigned",
    employee,
    underloadedList: underloaded,
  });
});

export default router;
