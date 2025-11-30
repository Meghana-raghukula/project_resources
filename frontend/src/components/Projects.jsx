import React, { useEffect, useState } from "react";
import { API } from "../api";
import CardBox from "./CardBox";


export default function Projects() {
const [projects, setProjects] = useState([]);
const [title, setTitle] = useState("");
const [skills, setSkills] = useState("");


const load = async () => {
const res = await API.get("/projects");
setProjects(res.data);
};
useEffect(() => { load(); }, []);


const add = async () => {
await API.post("/projects/add", { title, requiredSkills: skills.split(",") });
load();
};


return (
<CardBox>
<h3>Add Project</h3>
<input placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
<input placeholder="Required Skills" onChange={(e) => setSkills(e.target.value)} />
<button onClick={add}>Add</button>


<h3>Projects</h3>
<ul>
{projects.map((p) => (
<li key={p._id}>{p.title}</li>
))}
</ul>
</CardBox>
);
}