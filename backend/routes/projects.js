import express from "express";
import Project from "../models/Project.js";

const router = express.Router();

// Add Project
router.post("/", async (req, res) => {
  const { title, requiredSkills } = req.body;

  const project = new Project({
    title,
    requiredSkills: requiredSkills.split(",").map(s => s.trim()),
  });

  await project.save();
  res.json(project);
});

// Get All
router.get("/", async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

export default router;
