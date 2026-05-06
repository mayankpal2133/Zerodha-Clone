import React from "react";
import {Link} from "react-router-dom";

function Topbar(){
    return(
        <div className="Topbar">
            <p>NIFTY50</p>
            <p style={{marginLeft:"20px"}} className="topbarPara">100.2</p>

            <p className="sensex">SENSEX</p>
            <p style={{marginLeft:"20px"}} className="topbarPara">100.2</p>
        </div>
    
    )
}

export{Topbar}