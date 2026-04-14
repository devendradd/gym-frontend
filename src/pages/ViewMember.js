// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import "./ViewMember.css";

// function ViewMembers() {
//   const [members, setMembers] = useState([]);
//   const navigate = useNavigate();

//   const fetchMembers = async () => {
//     try {
//       const res = await axios.get("http://localhost:3000/members");
//       setMembers(res.data);
//     } catch (err) {
//       console.error("Failed to fetch members", err);
//     }
//   };

//   const deleteMember = async (id) => {
//     if (!window.confirm("Delete this member?")) return;
//     try {
//       await axios.delete(`http://localhost:3000/members/${id}`);
//       setMembers((prev) => prev.filter((m) => m.id !== id));
//     } catch (err) {
//       console.error("Failed to delete member", err);
//     }
//   };

//   useEffect(() => {
//     fetchMembers();
//   }, []);

//   return (
//     <div className="members-page">
//       <div className="members-header">
//         <h2>All Members</h2>
//         <span className="members-count">{members.length} Members</span>
//       </div>

//       {members.length === 0 ? (
//         <div className="empty">No members found.</div>
//       ) : (
//         <div className="members-grid">
//           {members.map((m) => (
//             <article className="member-card" key={m.id}>
//               <header className="card-head">
//                 <div className="member-name">{m.name || "—"}</div>
//                 <div className="bmi-badge">{m.bmi ? `${m.bmi}` : "—"}</div>
//               </header>

//               <div className="card-body">
//                 <div className="row">
//                   <span className="label">Phone</span>
//                   <span className="value">{m.phone || "—"}</span>
//                 </div>

//                 <div className="row">
//                   <span className="label">Email</span>
//                   <span className="value">{m.email || "—"}</span>
//                 </div>

//                 <div className="row">
//                   <span className="label">Height</span>
//                   <span className="value">{m.height ? `${m.height} cm` : "—"}</span>
//                 </div>

//                 <div className="row">
//                   <span className="label">Weight</span>
//                   <span className="value">{m.weight ? `${m.weight} kg` : "—"}</span>
//                 </div>

//                 <div className="row">
//                   <span className="label">Address</span>
//                   <span className="value">{m.address || "—"}</span>
//                 </div>
//               </div>

//               <footer className="card-actions">
//                 <button className="btn btn-edit" onClick={() => navigate(`/update/${m.id}`)}>
//                   Edit
//                 </button>
//                 <button className="btn btn-delete" onClick={() => deleteMember(m.id)}>
//                   Delete
//                 </button>
//               </footer>
//             </article>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default ViewMembers;



//basic code
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ViewMembers() {
  const [members, setMembers] = useState([]);
  const navigate = useNavigate();

  const fetchMembers = async () => {
    const res = await axios.get("http://localhost:3000/members");
    setMembers(res.data);
  };

  const deleteMember = async (id) => {
    await axios.delete(`http://localhost:3000/members/${id}`);
    fetchMembers();
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  return (
    <div>
      <h2>All Members</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>BMI %</th>
            <th>Height in cm</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {members.map((m) => (
            <tr key={m.id}>
              <td>{m.name}</td>
              <td>{m.phone}</td>
              <td>{m.email}</td>
              <td>{m.bmi}</td>
              <td>{m.height}</td>
              <td>
                <button onClick={() => navigate(`/update/${m.id}`)}>
                  Edit
                </button>
                <button onClick={() => deleteMember(m.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ViewMembers;