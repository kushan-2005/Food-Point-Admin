import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Person, Email, Lock } from "@mui/icons-material";
import "./AdminRegister.css";

function AdminRegister() {

  const [admin, setAdmin] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {

    if (!admin.name || !admin.email || !admin.password) {
      alert("All fields are required!");
      return;
    }

    try {
      const response = await fetch("http://localhost:9000/api/admin/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(admin),
      });

      const responseText = await response.text();
      let data;
      try {
        data = JSON.parse(responseText);
      } catch (e) {
        console.error("Failed to parse JSON response:", responseText);
        throw new Error("Server returned non-JSON response. Check console for details.");
      }

      if (response.ok) {
        alert("Admin Registered Successfully");
        navigate("/adminlogin");
      } else {
        alert(data.message || "Registration failed");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error interacting with the server!");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="admin-register-box">
        <h2>Join as Admin</h2>
        <p className="auth-subtitle">Create your account to start managing your food business.</p>

        <div className="input-block">
          <label>Full Name</label>
          <div className="input-field-wrapper">
            <Person className="input-icon" />
            <input
              type="text"
              name="name"
              placeholder="e.g. John Doe"
              value={admin.name}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="input-block">
          <label>Email Address</label>
          <div className="input-field-wrapper">
            <Email className="input-icon" />
            <input
              type="email"
              name="email"
              placeholder="e.g. admin@food.com"
              value={admin.email}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="input-block">
          <label>Password</label>
          <div className="input-field-wrapper">
            <Lock className="input-icon" />
            <input
              type="password"
              name="password"
              placeholder="Create a strong password"
              value={admin.password}
              onChange={handleChange}
            />
          </div>
        </div>

        <button className="gradient-btn" onClick={handleRegister}>
          Register Account
        </button>

        <p className="auth-footer">
          Already have an account? <Link to="/adminlogin">Log in instead</Link>
        </p>
      </div>
    </div>
  );
}

export default AdminRegister;
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./AdminRegister.css"

// function AdminRegister() {
//   const [admin, setAdmin] = useState({
//     name: "",
//     email: "",
//     password: ""
//   });

//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setAdmin({ ...admin, [e.target.name]: e.target.value });
//   };

//   const handleRegister = () => {
//     if (!admin.name || !admin.email || !admin.password) {
//       alert("All fields are required!");
//       return;
//     }

//     const storedAdmins = JSON.parse(localStorage.getItem("allAdmins")) || [];
//     storedAdmins.push(admin);

//     localStorage.setItem("allAdmins", JSON.stringify(storedAdmins));

//     alert("Admin Registered Successfully");
//     navigate("/adminlogin");
//   };

//   return (
//     <div>
//       <h2>Admin Register</h2>

//       <input
//         type="text"
//         name="name"
//         placeholder="Enter Name"
//         value={admin.name}
//         onChange={handleChange}
//       /><br/>

//       <input
//         type="email"
//         name="email"
//         placeholder="Enter Email"
//         value={admin.email}
//         onChange={handleChange}
//       /><br/>

//       <input
//         type="password"
//         name="password"
//         placeholder="Enter Password"
//         value={admin.password}
//         onChange={handleChange}
//       /><br/>

//       <button onClick={handleRegister}>Register Admin</button>
//     </div>
//   );
// }

// export default AdminRegister;