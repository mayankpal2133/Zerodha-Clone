// import React, { useEffect, useState } from "react";
// import axios from "axios";


// function Signup(){
    
//      const [email, setEmail] = useState("");
//      const [password, setPassword] = useState("");


//      const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:3002/login", { email, password });
//       localStorage.setItem("authToken", res.data.token);
//           window.location.href = `http://localhost:3001?token=${res.data.token}`;

//     } catch (err) {
//       alert("Invalid credentials");
//     }
//   };
    
//     return(
//         <div className="container">
//             <input placeholder="Enter username" name="username" onChange={(e)=>{setEmail(e.target.value)}}/><br/><br/>
//             <input placeholder="Enter Password" name="password"  onChange={(e)=>{setPassword(e.target.value)}}/><br/><br/>
//             <button className="btn btn-primary" onClick={handleLogin}>Login</button>

//         </div>
//     )
// }


// export{Signup}

import React, { useState } from "react";
import axios from "axios";
import "./Signup.css"

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3002/login", { email, password });
      localStorage.setItem("authToken", res.data.token);
      window.location.href = `http://localhost:3001?token=${res.data.token}`;
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2 className="title">Welcome Back 👋</h2>
        <p className="subtitle">Login to continue</p>

        <input 
          placeholder="Enter Email"
          type="email"
          className="input"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="Enter Password"
          type="password"
          className="input"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

export { Signup };
