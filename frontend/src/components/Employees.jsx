import React, { useEffect, useState } from "react";
import { API } from "../api";
import CardBox from "./CardBox";


export default function Employees() {
const [employees, setEmployees] = useState([]);
const [name, setName] = useState("");
const [skills, setSkills] = useState("");


const load = async () => {
const res = await API.get("/employees");
setEmployees(res.data);
};


useEffect(() => { load(); }, []);


const add = async () => {
await API.post("/employees/add", { name, skills: skills.split(",") });
load();
};
return (
<CardBox>
<h3>Add Employee</h3>
<input placeholder="Name" onChange={(e) => setName(e.target.value)} />
<input placeholder="Skills" onChange={(e) => setSkills(e.target.value)} />
<button onClick={add}>Add</button>


<h3>Employees</h3>
<ul>
{employees.map((e) => (
<li key={e._id}>{e.name} – Workload: {e.workload}%</li>
))}
</ul>
</CardBox>
);
}