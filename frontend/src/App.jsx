import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api";

function App() {
  const [page, setPage] = useState("employees");

  return (
    <div>
      <header className="header">
        <h1>Project Resource Allocation System</h1>

        <div className="nav-buttons">
          <button
            className={page === "employees" ? "active" : ""}
            onClick={() => setPage("employees")}
          >
            Employees
          </button>

          <button
            className={page === "projects" ? "active" : ""}
            onClick={() => setPage("projects")}
          >
            Projects
          </button>

          <button
            className={page === "assign" ? "active" : ""}
            onClick={() => setPage("assign")}
          >
            Assign
          </button>
        </div>
      </header>

      {page === "employees" && <Employees />}
      {page === "projects" && <Projects />}
      {page === "assign" && <Assign />}
    </div>
  );
}

/* ---------------- EMPLOYEES PAGE ---------------- */
function Employees() {
  const [name, setName] = useState("");
  const [skills, setSkills] = useState("");
  const [list, setList] = useState([]);

  const load = async () => {
    const { data } = await axios.get(`${API}/employees`);
    setList(data);
  };

  useEffect(() => { load(); }, []);

  const add = async () => {
    await axios.post(`${API}/employees`, { name, skills });
    setName("");
    setSkills("");
    load();
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Add Employee</h2>

        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
        <input value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="Skills" />

        <button className="btn-primary" onClick={add}>Add</button>
      </div>

      <div className="card employee-list">
        <h2>Employees</h2>

        <ul>
          {list.map((e) => (
            <li key={e._id}>
              {e.name} – Workload:
              <span>{e.workload}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------- PROJECTS PAGE ---------------- */
function Projects() {
  const [title, setTitle] = useState("");
  const [skills, setSkills] = useState("");
  const [list, setList] = useState([]);

  const load = async () => {
    const { data } = await axios.get(`${API}/projects`);
    setList(data);
  };

  useEffect(() => { load(); }, []);

  const add = async () => {
    await axios.post(`${API}/projects`, { title, requiredSkills: skills });
    setTitle("");
    setSkills("");
    load();
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Add Project</h2>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
        <input value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="Required Skills" />
        <button className="btn-primary" onClick={add}>Add</button>
      </div>

      <div className="card employee-list">
        <h2>Projects</h2>
        <ul>
          {list.map((p) => (
            <li key={p._id}>
              {p.title}
              <span>{p.requiredSkills.join(", ")}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------- ASSIGN PAGE ---------------- */
function Assign() {
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);

  const [employee, setEmployee] = useState("");
  const [project, setProject] = useState("");

  const [msg, setMsg] = useState("");
  const [underList, setUnderList] = useState([]);

  useEffect(() => {
    axios.get(`${API}/employees`).then(res => setEmployees(res.data));
    axios.get(`${API}/projects`).then(res => setProjects(res.data));
  }, []);

  const assign = async () => {
    const res = await axios.post(`${API}/assign`, {
      employeeId: employee,
      projectId: project
    });

    if (res.data.status === "overload") {
      setMsg("❌ Employee Overloaded!");
    } else {
      setMsg("✅ Assigned Successfully!");
      setUnderList(res.data.underloadedList);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Assign Project</h2>

        {msg && <div className="success">{msg}</div>}

        <select onChange={(e) => setEmployee(e.target.value)}>
          <option>Select Employee</option>
          {employees.map((e) => (
            <option key={e._id} value={e._id}>{e.name}</option>
          ))}
        </select>

        <select onChange={(e) => setProject(e.target.value)}>
          <option>Select Project</option>
          {projects.map((p) => (
            <option key={p._id} value={p._id}>{p.title}</option>
          ))}
        </select>

        <button className="btn-primary" onClick={assign}>Assign</button>

        {underList.length > 0 && (
          <div style={{ marginTop: "20px" }}>
            <h3>Recommended Employees (Low Workload)</h3>
            <ul>
              {underList.map((u) => (
                <li key={u._id}>{u.name} – {u.workload}%</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
