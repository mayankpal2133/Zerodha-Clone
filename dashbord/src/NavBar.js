import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CheckLogin } from "./checkLogin";


function Navbar() {
  let [trackerClass, updaterClass] = useState(0);
  let [isDropdownopen, updateDropdown] = useState(false);
  

  function UpdaterClassFunction(index) {
    updaterClass(index);
  }

  function UpdateDropDownFun() {
    updateDropdown(!isDropdownopen);
  }


  return (
    <>
      <div
        className="Navbar"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between", // 🔹 image left, baaki right
          padding: "10px 20px",
        }}
      >
        {/* Left: Image */}
        <img
          src="/images/images (1).png"
          style={{ width: "50px", height: "50px" }}
          alt="logo"
        />

        {/* Right: Links + Circle + UserID */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <Link to="/" style={{ textDecoration: "none" }} onClick={() => UpdaterClassFunction(0)}>
            <p className={trackerClass === 0 ? "orangeClass" : "simpleClass"}>DashBord</p>
          </Link>
          <Link to="/Orders" style={{ textDecoration: "none" }} onClick={() => UpdaterClassFunction(1)}>
            <p className={trackerClass === 1 ? "orangeClass" : "simpleClass"}>Orders</p>
          </Link>
          <Link to="/Holdings" style={{ textDecoration: "none" }} onClick={() => UpdaterClassFunction(2)}>
            <p className={trackerClass === 2 ? "orangeClass" : "simpleClass"}>Holdings</p>
          </Link>
          <Link to="/Positions" style={{ textDecoration: "none" }} onClick={() => UpdaterClassFunction(3)}>
            <p className={trackerClass === 3 ? "orangeClass" : "simpleClass"}>Positions</p>
          </Link>
          <Link to="/Funds" style={{ textDecoration: "none" }} onClick={() => UpdaterClassFunction(4)}>
            <p className={trackerClass === 4 ? "orangeClass" : "simpleClass"}>Funds</p>
          </Link>
          <Link to="/Apps" style={{ textDecoration: "none" }} onClick={() => UpdaterClassFunction(5)}>
            <p className={trackerClass === 5 ? "orangeClass" : "simpleClass"}>Apps</p>
          </Link>

          {/* vertical line */}
          <div style={{ height: "30px", borderLeft: "1px solid black" }}></div>

          {/* Circle */}
          <div
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              backgroundColor: "#007bff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: "24px",
              fontWeight: "bold",
              boxShadow: "0 0 10px rgba(0,0,0,0.2)",
              cursor: "pointer",
            }}
            onClick={UpdateDropDownFun}
          >
            MP
               {isDropdownopen && <CheckLogin/>} 
          </div>

          <p style={{ margin: 0 }}>User ID</p>
        </div>
      </div>
      <hr style={{ width: "135%" }} />
    </>
  );
}

export { Navbar };
