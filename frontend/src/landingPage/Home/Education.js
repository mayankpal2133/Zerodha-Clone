import React from "react";

function Education(){
    return(
        <>
        <div className="container" style={{marginTop:"100px"}}>
            <div className="row">
                <div className="col-6">
                    <img src="/media/imags/education.svg" style={{marginLeft:"10px"}}></img>
                </div>
                <div className="col-6">
                    <h3 className="mt-5">Free and open market education</h3>
                    <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <a href="">Varsity<i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    <p className="mt-5">TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                    <a href="">TradingQ&A<i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>
            </div>
        </div>
        </>
    )
}

export {Education}