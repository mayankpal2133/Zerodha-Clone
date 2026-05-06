import React from "react";

function Awards(){
    return(
        <>
        <div className="cotainer mt-5 ">
            <div className="row">
                <div className="col-6">
                <img src="/media/imags/largestBroker.svg" alt="Awards img" style={{width:"400px",marginLeft:"70px"}}></img>
                </div>
                <div className="col-6 mt-1">
                    <h1 className="mb-2">Largest Stock Brocker in India</h1>
                    <p className="mb-4">2+M Zerodha client contribute to over 15% of all retail order volumes in india daily by trading and investing in:
                    </p>
                    <div className="row" >
                    <div className="col-6">
                        <ul>
                            <li>Futures and options</li>
                            <li>Commodity derivatives</li>
                            <li>Currency derivatives</li>
                        </ul>
                    </div>
                    <div className="col-6">
                        <ul>
                            <li>stocks and IPo's</li>
                            <li>Direct mutual funds</li>
                            <li>Bonds and Govt security</li>
                        </ul>
                    </div>
                    <img src="/media/imags/pressLogos.png" alt="Reconizations image" style={{width:"700px",marginTop:"10px"}}></img>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}

export {Awards}