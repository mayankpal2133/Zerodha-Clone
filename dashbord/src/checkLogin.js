import React, { useEffect, useState } from "react";
import axios from "axios";


function CheckLogin() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    let token = localStorage.getItem("authToken");
     if (!token) {
    const params = new URLSearchParams(window.location.search);
    token = params.get("token");
    if (token) localStorage.setItem("authToken", token);
  }
    if (!token) {
      window.location.href = "http://localhost:3000"; // login app
      return;
    }

    axios.get("http://localhost:3002/verify", {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then(res => setUser(res.data.user) )
    .catch(() => {
      localStorage.removeItem("authToken");
      window.location.href = "http://localhost:3000";
    });
  }, []);

  if (!user) return <h2>Loading...</h2>;

return (
  <div
    style={{
      width: "120px",
      height: "40px",
      marginTop: "120px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <button
      onClick={() => {
        localStorage.removeItem("authToken");
        window.location.href = "http://localhost:3000";
      }}
      style={{
        width: "120px",
        height: "40px",
        background: "rgba(255, 255, 255, 0.3)",
        backdropFilter: "blur(8px)",
        border: "1.5px solid rgba(0,0,0,0.4)",
        borderRadius: "10px",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
        transition: "0.3s",
      }}
      onMouseEnter={(e) => {
        e.target.style.background = "black";
        e.target.style.color = "white";
        e.target.style.transform = "scale(1.05)";
        e.target.style.boxShadow = "0px 4px 10px rgba(0,0,0,0.3)";
      }}
      onMouseLeave={(e) => {
        e.target.style.background = "rgba(255, 255, 255, 0.3)";
        e.target.style.color = "black";
        e.target.style.transform = "scale(1)";
        e.target.style.boxShadow = "none";
      }}
    >
      Logout
    </button>
  </div>
);

}

export { CheckLogin};
