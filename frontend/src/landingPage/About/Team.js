import React from "react";

function Team(){
    return(
       <div className="container">
        <div className="row"><h4 style={{marginLeft:"620px"}}>People</h4></div>
        <div className="row" style={{marginTop:"80px"}}>
            <div className="col-6" >
               <img
                 src="/media/imags/nithinKamath.jpg"
                 alt="founder"
                 className="rounded-circle"
                 style={{ width: "300px", height: "300px", objectFit: "cover", marginLeft:"200px"}}
                />

                <h5 style={{marginLeft:"280px"}}>Nithin Kamath</h5>
                <h6 className="text-muted" style={{marginLeft:"300px"}}>Founder,CEO</h6>
            </div>
            <div className="col-6 fs-5">
                <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>

                <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>

                <p>Playing basketball is his zen.</p>

                <p>Connect on <a href="#">Homepage</a> / <a href="#">TradingQnA</a> / <a href="#"> Twitter </a></p>
            </div>

        </div>
       </div>
    )
}

export{Team}