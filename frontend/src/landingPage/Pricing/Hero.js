import React from "react";

function Hero(){
    return(
        <div className="container">
            <div className="text-center" style={{marginTop:"100px"}}>
            <h3 className="mb-4">Charges</h3>
            <p className="text-muted fs-4">List of all charges and taxes</p>
            </div>
            <div className="row" style={{marginTop:"100px"}}>
                <div className="col">
                    <img src="/media/imags/pricingEquity.svg" alt="img1"/>
                    <h1 className="fs-2" style={{marginLeft:"75px"}}>Free equity delivery</h1>
                    <p className="text-muted text-center fs-5">All equity delivery investment(NSE,BSE),are absolutely free - ₹ 0 brockerage.</p>
                </div>
                 <div className="col">
                    <img src="/media/imags/other-trades.svg" alt="img2"/>
                    <h1 className="fs-2" style={{marginLeft:"10px"}}>Intraday and F&O trades</h1>
                    <p className="text-muted text-center fs-5">Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                 </div>
                 <div className="col">
                    <img src="/media/imags/pricingEquity.svg" alt="img3"/>
                    <h1 className="fs-2" style={{marginLeft:"100px"}}>Free direct MF</h1>
                    <p className="text-muted text-center fs-5">All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                 </div>
                
            </div>
            <div className="text-center" style={{marginTop:"100px"}}>
                <h1>Open a Zerodha account</h1>
                <p className="text-muted">Modern platform and apps, ₹ 0 investment, and flat  ₹ 20 intraday and F&O traders</p>
                <button className="btn btn-primary">Signup for free</button>
            </div>
        </div>
    )
}

export{Hero}