import React from "react";

function Funds(){
    return(
        <div className="container" style={{alignContent:"center"}}>
            <button className="btn btn-primary" style={{backgroundColor:"green", borderColor:"green"}} > Add Funds</button>
            <button className="btn btn-primary" style={{marginLeft:"10px" }}>Withdraw</button>
        </div>
    )
}

export{Funds}