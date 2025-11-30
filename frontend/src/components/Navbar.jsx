function Navbar({ setTab }) {
return (
<div className="navbar">
<h2>Project Resource Allocation System</h2>
<div className="links">
<button onClick={() => setTab("employees")}>Employees</button>
<button onClick={() => setTab("projects")}>Projects</button>
<button onClick={() => setTab("assign")}>Assign</button>
</div>
</div>
);
}
export default Navbar;