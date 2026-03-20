import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Email, Lock, Login } from "@mui/icons-material";
import "./AdminLogin.css";

function AdminLogin() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {

    try {
      const response = await fetch("http://localhost:9000/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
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
        alert("Login Successful");

        localStorage.setItem("adminLoggedIn", "true");
        localStorage.setItem("adminToken", data.token);
        localStorage.setItem("adminData", JSON.stringify(data.admin));

        navigate("/admindashboard");

      } else {
        alert(data.message || "Invalid email or password");
      }
    } catch (error) {
      console.error("Error connecting to server:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="admin-login-container">
        <h2>Admin Portal</h2>
        <p className="auth-subtitle">Welcome back! Access your dashboard with your credentials.</p>

        <div className="input-block">
          <label>Email Address</label>
          <div className="input-field-wrapper">
            <Email className="input-icon" />
            <input
              type="email"
              placeholder="e.g. admin@food.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="input-block">
          <label>Password</label>
          <div className="input-field-wrapper">
            <Lock className="input-icon" />
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <button className="gradient-btn" onClick={handleLogin}>
          Sign In Now
        </button>

        <p className="auth-footer">
          New to the platform? <Link to="/adminregister">Create an account</Link>
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./adminlogin.css"

// function AdminLogin() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = () => {
//     const storedAdmins = JSON.parse(localStorage.getItem("allAdmins")) || [];

//     const found = storedAdmins.find(
//       (a) => a.email === email && a.password === password
//     );

//     if (found) {
//       alert("Login Successful");
//       localStorage.setItem("adminLoggedIn", true);
//       navigate("/admindashboard");
//     } else {z
//       alert("Invalid email or password");
//     }
//   };

//   return (
//     <div>
//  <h2>Admin Login</h2>

//       <input
//         type="email"
//         placeholder="Enter Email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       /><br/>

//       <input
//         type="password"
//         placeholder="Enter Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       /><br/>

//       <button onClick={handleLogin}>Login</button>
//     </div>
//   );
// }

// export default AdminLogin;
// // import React, { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import "./AdminLogin.css";

// // const AdminLogin = () => {
// //   const [admin, setAdmin] = useState({ username: "", password: "" });
// //   const navigate = useNavigate();

// //   const handleLogin = () => {
// //     if (admin.username === "admin" && admin.password === "admin123") {
// //       alert("Admin Login Successful");
// //       navigate("/admin/dashboard");
// //     } else {
// //       alert("Invalid Credentials");
// //     }
// //   };

// //   return (
// //     <div className="admin-login-container">
// //       <div className="admin-login-box">
// //         <h2>Admin Login</h2>

// //         <input
// //           type="text"
// //           placeholder="Enter Username"
// //           className="admin-input"
// //           value={admin.username}
// //           onChange={(e) =>
// //             setAdmin({ ...admin, username: e.target.value })
// //           }
// //         />

// //         <input
// //           type="password"
// //           placeholder="Enter Password"
// //           className="admin-input"
// //           value={admin.password}
// //           onChange={(e) =>
// //             setAdmin({ ...admin, password: e.target.value })
// //           }
// //         />

// //         <button className="admin-btn" onClick={handleLogin}>
// //           Login
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // export default AdminLogin;