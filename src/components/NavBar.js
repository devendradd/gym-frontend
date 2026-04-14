// import React from "react";
// import { NavLink } from "react-router-dom";
// import "./NavBar.css";

// function Navbar() {
//   return (
//     <nav className="navbar">
//       <div className="logo">
//         Gym<span className="logo-sub">IMCC</span>
//       </div>

//       <div className="nav-links">
//         <NavLink to="/" end className={({ isActive }) => (isActive ? "link active" : "link")}>
//           Add Member
//         </NavLink>

//         <NavLink to="/view" className={({ isActive }) => (isActive ? "link active" : "link")}>
//           View Members
//         </NavLink>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;




// // basic routing
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <Link to="/" style={{ marginRight: "10px" }}>Add Member</Link>
      <Link to="/view">View Members</Link>
    </nav>
  );
}

export default Navbar;