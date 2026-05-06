import React ,{useState}from "react";
import { Link } from "react-router-dom";

function Navbar(){
    return(
        <>
        <nav class="navbar navbar-expand-lg bg-body-tertiary border-bottem">
  <div class="container-fluid">
      <Link to="/">  <img src="/media/imags/logo.svg" alt="img" style={{width:"200px",height:"30px", marginLeft:"80px"}}></img></Link>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarScroll" aria-controls="navbarScroll" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarScroll">
      <ul class="navbar-nav me-auto my-2 my-lg-0 navbar-nav-scroll" style={{marginLeft:"800px"}} >
        <li class="nav-item">
          <Link class="nav-link active" aria-current="page" to="/Signup">Signup</Link>
        </li>
         <li class="nav-item">
          <Link class="nav-link active" aria-current="page" to="/About">About</Link>
        </li>
        <li class="nav-item">
          <Link class="nav-link active" aria-current="page" to="/Products">Product</Link>
        </li>
         <li class="nav-item">
          <Link class="nav-link active" aria-current="page" to="/pricing">Pricing</Link>
        </li>
         <li class="nav-item">
          <Link class="nav-link active" aria-current="page" to="/support">Support</Link>
        </li>
      </ul>
        
    </div>
  </div>
</nav>
        </>
    )
}

export{Navbar}