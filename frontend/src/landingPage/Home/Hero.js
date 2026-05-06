import React from "react";

function Hero(){
    return(
        <div className="container text-center " style={{marginBottom:"100px"}}>
            <div className="row">
                <div className="col">
                    <img src="/media/imags/homeHero.png" alt="Hero img" style={{width:"1200px", height:"500px"}}>
                        </img>
                        <h1 className="mt-5">Invest in everything</h1>
                        <p className="mb-4">Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                        <button className="btn btn-primary" style={{width:"150px", height:"45px"}}>Sign up for free</button>
                </div>
            </div>

        </div>
    )
}

export {Hero}