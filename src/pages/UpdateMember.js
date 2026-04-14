// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useParams, useNavigate } from "react-router-dom";
// import "./UpdateMember.css";

// function UpdateMember() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     email: "",
//     address: "",
//     height: "",
//     weight: "",
//     bmi: ""
//   });
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState(null);
//   const [errors, setErrors] = useState({});

//   useEffect(() => {
//     const fetchMember = async () => {
//       try {
//         const res = await axios.get(`http://localhost:3000/members/${id}`);
//         if (res.data) setForm(res.data);
//       } catch (err) {
//         // fallback to fetch-all if server doesn't support /members/:id
//         try {
//           const res = await axios.get("http://localhost:3000/members");
//           const member = res.data.find((m) => String(m.id) === String(id));
//           if (member) setForm(member);
//         } catch (e) {
//           console.error("Failed to load member", e);
//         }
//       }
//     };
//     fetchMember();
//   }, [id]);

//   useEffect(() => {
//     const h = parseFloat(form.height);
//     const w = parseFloat(form.weight);
//     if (h > 0 && w > 0) {
//       const bmi = (w / ((h / 100) ** 2)).toFixed(2);
//       setForm((prev) => ({ ...prev, bmi }));
//     } else {
//       setForm((prev) => ({ ...prev, bmi: "" }));
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [form.height, form.weight]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     if ((name === "height" || name === "weight" || name === "phone") && value && !/^[0-9.]*$/.test(value)) {
//       return;
//     }
//     setForm((prev) => ({ ...prev, [name]: value }));
//     setErrors((prev) => ({ ...prev, [name]: null }));
//   };

//   const validate = () => {
//     const errs = {};
//     if (!form.name.trim()) errs.name = "Name is required";
//     if (!form.phone.trim()) errs.phone = "Phone is required";
//     if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Invalid email";
//     if (form.height && (isNaN(Number(form.height)) || Number(form.height) <= 0)) errs.height = "Enter valid height";
//     if (form.weight && (isNaN(Number(form.weight)) || Number(form.weight) <= 0)) errs.weight = "Enter valid weight";
//     return errs;
//   };

//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     setMessage(null);
//     const v = validate();
//     if (Object.keys(v).length) {
//       setErrors(v);
//       return;
//     }

//     try {
//       setLoading(true);
//       await axios.put(`http://localhost:3000/members/${id}`, form);
//       setMessage({ type: "success", text: "Member updated successfully" });
//       setTimeout(() => navigate("/view"), 800);
//     } catch (err) {
//       console.error(err);
//       setMessage({ type: "error", text: "Update failed. Try again." });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="update-page">
//       <div className="card">
//         <div className="card-title-row">
//           <h2 className="card-title">Update Member</h2>
//           <button className="btn btn-cancel" onClick={() => navigate(-1)}>Back</button>
//         </div>

//         {message && (
//           <div className={`alert ${message.type === "error" ? "alert-error" : "alert-success"}`}>
//             {message.text}
//           </div>
//         )}

//         <form className="member-form" onSubmit={handleUpdate} noValidate>
//           <div className="form-row">
//             <label>
//               Name
//               <input name="name" value={form.name} onChange={handleChange} placeholder="Full name" />
//               {errors.name && <small className="error">{errors.name}</small>}
//             </label>

//             <label>
//               Phone
//               <input name="phone" value={form.phone} onChange={handleChange} placeholder="e.g. 9876543210" />
//               {errors.phone && <small className="error">{errors.phone}</small>}
//             </label>
//           </div>

//           <div className="form-row">
//             <label>
//               Email
//               <input name="email" value={form.email} onChange={handleChange} placeholder="email@example.com" />
//               {errors.email && <small className="error">{errors.email}</small>}
//             </label>

//             <label>
//               Address
//               <input name="address" value={form.address} onChange={handleChange} placeholder="City, State" />
//             </label>
//           </div>

//           <div className="form-row">
//             <label>
//               Height (cm)
//               <input name="height" value={form.height} onChange={handleChange} placeholder="e.g. 175" />
//               {errors.height && <small className="error">{errors.height}</small>}
//             </label>

//             <label>
//               Weight (kg)
//               <input name="weight" value={form.weight} onChange={handleChange} placeholder="e.g. 70" />
//               {errors.weight && <small className="error">{errors.weight}</small>}
//             </label>
//           </div>

//           <div className="form-row bmi-row">
//             <label className="bmi-label">
//               BMI
//               <input name="bmi" value={form.bmi} readOnly placeholder="Auto calculated" />
//             </label>

//             <div className="bmi-info">
//               <small>Under 18.5: Underweight</small>
//               <small>18.5–24.9: Normal</small>
//               <small>25–29.9: Overweight</small>
//               <small>30+: Obese</small>
//             </div>
//           </div>

//           <div className="form-actions">
//             <button type="submit" className="btn primary" disabled={loading}>
//               {loading ? "Updating..." : "Update"}
//             </button>

//             <button
//               type="button"
//               className="btn"
//               onClick={() => {
//                 // reload original data
//                 axios.get(`http://localhost:3000/members/${id}`).then((res) => {
//                   if (res.data) setForm(res.data);
//                 }).catch(() => {
//                   setForm({ name: "", phone: "", email: "", address: "", height: "", weight: "", bmi: "" });
//                 });
//                 setErrors({});
//                 setMessage(null);
//               }}
//             >
//               Reset
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default UpdateMember;


//basic code
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function UpdateMember() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    height: "",
    weight: "",
    bmi: ""
  });

  useEffect(() => {
    axios.get("http://localhost:3000/members").then((res) => {
      const member = res.data.find((m) => m.id === parseInt(id));
      if (member) setForm(member);
    });
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    if (e.target.name === "height" || e.target.name === "weight") {
      const height = e.target.name === "height" ? e.target.value : form.height;
      const weight = e.target.name === "weight" ? e.target.value : form.weight;

      if (height && weight) {
        const bmi = (weight / ((height / 100) ** 2)).toFixed(2);
        setForm((prev) => ({ ...prev, bmi }));
      }
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:3000/members/${id}`, form);
    alert("Updated!");
    navigate("/view");
  };

  return (
    <div>
      <h2>Update Member</h2>
      <form onSubmit={handleUpdate}>
        {Object.keys(form).map((key) => (
          <input
            key={key}
            name={key}
            value={form[key]}
            onChange={handleChange}
          />
        ))}
        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default UpdateMember;