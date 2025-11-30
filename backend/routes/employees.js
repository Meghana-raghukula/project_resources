import express from "express";
import Employee from "../models/Employee.js";

const router = express.Router();

// Add Employee
router.post("/", async (req, res) => {
  const { name, skills } = req.body;

  const employee = new Employee({
    name,
    skills: skills.split(",").map(s => s.trim()),
    workload: 0
  });

  await employee.save();
  res.json(employee);
});

// Get All Employees
router.get("/", async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

export default router;
