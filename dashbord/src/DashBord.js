import React from "react";
import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";

function Dashbord(){
    const [allFunds,updateFunds] = useState([]);
    const [allHoldings,updateHoldings] = useState([])
    useEffect(()=>{
        axios.get("http://localhost:3002/funds")
        .then((res)=>{
            updateFunds(res.data);
        })
        axios.get("http://localhost:3002/Holdings")
        .then((res)=>{
            updateHoldings(res.data)

        })
    },[])
    return(
        <div className="container mt-5">
            <p className="mt-5 fs-2">Hi,Mayank Pal!</p>
            <hr style={{width:"1000px"}}/>
            <p className="mt-5 fs-4">Equity</p>

            <div className="row mt-5">
                <div className="col-5">
                    <p className="mt-3 fs-1">{(allFunds?.[0]?. margin_available ?? 0).toFixed(2)}</p>
                    <p>Margin available</p>
                    
                </div>
                
                    <div 
                      style={{
                      width: "0px",           
                      height: "150px",        
                     borderLeft: "1px solid black", 
                    marginLeft: "0",
                     }} 
                    ></div>

                <div className="col-6" style={{marginLeft:"35px"}}>
                    <p className="mt-4">Margins used:0</p>
                    <p>Opening balance:3.74k</p>
                </div>
            </div>
            <hr style={{width:"1000px"}} className="mt-5" />
            <p className="mt-5 fs-4" >Holgings({allHoldings.length})</p>

            <div className="row">
                <div className="col-5 mt-5">
                    <div style={{display:"flex", color:"green"}}>
                        <p className="fs-1">{(allFunds?.[0]?.p_and_l??0).toFixed(2)}</p>
                        <p style={{marginTop:"30px"}}>+5.20%</p>
                    </div>
                    <p>p&l</p>
                </div>
                
                    <div 
                      style={{
                      width: "0px",           
                      height: "150px",        
                     borderLeft: "1px solid black", 
                    marginLeft: "0",
                     }} 
                    ></div>
                <div className="col-6 mt-5">
                    <p>Current value : {(allFunds?. [0]?. current_value ?? 0).toFixed(2)}</p>
                    <p>Investment : {(allFunds?.[0]?.investment??0).toFixed(2)}</p>
                </div>
            </div>
        </div>
    )
}

export{Dashbord}