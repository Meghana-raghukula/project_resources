import { useState, useEffect } from "react";
import axios from "axios";

export default function Assign() {
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [selectedProject, setSelectedProject] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetchEmployees();
    fetchProjects();
  }, []);

  const fetchEmployees = async () => {
    const res = await axios.get("http://localhost:5000/employees");
    setEmployees(res.data);
  };

  const fetchProjects = async () => {
    const res = await axios.get("http://localhost:5000/projects");
    setProjects(res.data);
  };

  const handleAssign = async () => {
    if (!selectedEmployee || !selectedProject) return;

    await axios.post("http://localhost:5000/assign", {
      employee: selectedEmployee,
      project: selectedProject,
    });

    // Set result section
    setResult({
      employee: selectedEmployee,
      project: selectedProject,
      message: "Assigned Successfully",
    });
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Assign Project</h2>

      <select
        value={selectedEmployee}
        onChange={(e) => setSelectedEmployee(e.target.value)}
        style={{ padding: "10px", marginRight: "20px", width: "200px" }}
      >
        <option value="">Select Employee</option>
        {employees.map((emp) => (
          <option key={emp._id} value={emp.name}>
            {emp.name}
          </option>
        ))}
      </select>

      <select
        value={selectedProject}
        onChange={(e) => setSelectedProject(e.target.value)}
        style={{ padding: "10px", marginRight: "20px", width: "200px" }}
      >
        <option value="">Select Project</option>
        {projects.map((proj) => (
          <option key={proj._id} value={proj.title}>
            {proj.title}
          </option>
        ))}
      </select>

      <button
        onClick={handleAssign}
        style={{
          padding: "10px 25px",
          background: "#4b4bf5",
          color: "white",
          borderRadius: "8px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Assign
      </button>

      {/* ===== RESULT SECTION BELOW AFTER ASSIGN ===== */}
      {result && (
        <div
          style={{
            marginTop: "30px",
            background: "#fff8d1",
            padding: "15px 20px",
            borderRadius: "10px",
            width: "350px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <h4 style={{ marginBottom: "10px" }}>{result.message}</h4>
          <p><strong>Employee:</strong> {result.employee}</p>
          <p><strong>Project:</strong> {result.project}</p>
        </div>
      )}
    </div>
  );
}
