// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "./AddMember.css";

// function AddMember() {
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
//     const h = parseFloat(form.height);
//     const w = parseFloat(form.weight);
//     if (h > 0 && w > 0) {
//       const bmi = (w / ((h / 100) ** 2)).toFixed(2);
//       setForm((prev) => ({ ...prev, bmi }));
//     } else {
//       setForm((prev) => ({ ...prev, bmi: "" }));
//     }
//   }, [form.height, form.weight]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     // allow only numbers and dot for numeric fields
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

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage(null);
//     const v = validate();
//     if (Object.keys(v).length) {
//       setErrors(v);
//       return;
//     }

//     try {
//       setLoading(true);
//       await axios.post("http://localhost:3000/members", form);
//       setMessage({ type: "success", text: "Member added successfully!" });
//       setForm({ name: "", phone: "", email: "", address: "", height: "", weight: "", bmi: "" });
//     } catch (err) {
//       console.error(err);
//       setMessage({ type: "error", text: "Failed to add member. Try again." });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="add-member-page">
//       <div className="card">
//         <h2 className="card-title">Add Member</h2>

//         {message && (
//           <div className={`alert ${message.type === "error" ? "alert-error" : "alert-success"}`}>
//             {message.text}
//           </div>
//         )}

//         <form className="member-form" onSubmit={handleSubmit} noValidate>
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
//               {loading ? "Adding..." : "Add Member"}
//             </button>
//             <button
//               type="button"
//               className="btn"
//               onClick={() => {
//                 setForm({ name: "", phone: "", email: "", address: "", height: "", weight: "", bmi: "" });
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

// export default AddMember;



//basic code
import React, { useState } from "react";
import axios from "axios";

function AddMember() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    height: "",
    weight: "",
    bmi: ""
  });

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:3000/members", form);
    alert("Member Added!");
  };

  return (
    <div>
      <h2>Add Member</h2>
      <form onSubmit={handleSubmit}>
        {Object.keys(form).map((key) => (
          <input
            key={key}
            name={key}
            placeholder={key}
            value={form[key]}
            onChange={handleChange}
          />
        ))}
        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default AddMember;