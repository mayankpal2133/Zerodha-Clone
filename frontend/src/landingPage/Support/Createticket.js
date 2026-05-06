import React from "react";

function Createticket(){
    return(
        <div className="container" style={{marginTop:"50px"}}>
            <h2>To Create a ticket,select a relevant topic</h2>
            <div className="row mt-5">
                <div className="col">
                    <p><i class="fa fa-plus-circle" aria-hidden="true"></i> Account Opening</p>
                    <br/>
                    <a href="#" className="text-decoration-none">Online account opening</a><br/>
                    <a href="#"className="text-decoration-none">Offline account opening</a><br/>
                    <a href="#"className="text-decoration-none">Company,partnership and HUF account opening</a><br/>
                    <a href="#" className="text-decoration-none" >NRI account opening</a><br/>
                    <a href="#" className="text-decoration-none">Charges at Zerodha</a><br/>
                    <a href="#" className="text-decoration-none">Zerodha IDFC first bank 3-in-1 Account</a><br/>
                    <a href="#" className="text-decoration-none">Getting started</a><br/>
                </div>
                <div className="col">
                    <p><i class="fa fa-user" aria-hidden="true"></i> Your Zerodha Account</p>
                    <br/>
                    <a href="#" className="text-decoration-none">Login Credentials</a><br/>
                    <a href="#" className="text-decoration-none">Account modification and Segment Addition</a><br/>
                    <a href="#" className="text-decoration-none">DP IP and bank details</a><br/>
                    <a href="#" className="text-decoration-none">Your Profile</a><br/>
                    <a href="#" className="text-decoration-none">Transfer and conversion of share</a>
                </div>
                <div className="col">
                    <p><i class="fa fa-bar-chart" aria-hidden="true"></i> Your Zerodha Account</p>
                    <br/>
                    <a href="#" className="text-decoration-none">Margin,leverage,product and order</a><br/>
                    <a href="#" className="text-decoration-none">Kit web and Mobile</a><br/>
                    <a href="#" className="text-decoration-none">Trading FAQs</a><br/>
                    <a href="#"className="text-decoration-none">Corporate Actions</a><br/>
                    <a href="#" className="text-decoration-none"> Sentinrl</a><br/>
                    <a href="#" className="text-decoration-none">Kite API</a><br/>
                    <a href="#" className="text-decoration-none">Pi and other platforms</a><br/>
                    <a href="#" className="text-decoration-none">Stockreports+</a><br/>
                    <a href="#" className="text-decoration-none">GTT</a>
                </div>
            </div>
            <div className="row" style={{marginTop:"100px"}}>
                <div className="col">
                    <p><i class="fa fa-credit-card" aria-hidden="true"></i> Funds</p>
                    <br/>
                    <a href="#" className="text-decoration-none">Adding Funds</a><br/>
                    <a href="#" className="text-decoration-none">Funds Withdrawls</a><br/>
                    <a href="#" className="text-decoration-none">eMandates</a><br/>
                    <a href="#" className="text-decoration-none">Adding Bank Accounts</a>
                </div>
                <div className="col">
                    <p><i class="fa fa-circle-o-notch" aria-hidden="true"></i> Console</p>
                    <br/>
                    <a href="#" className="text-decoration-none">Reports</a><br/>
                    <a href="#" className="text-decoration-none">ledger</a><br/>
                    <a href="#" className="text-decoration-none">Portfolio</a><br/>
                    <a href="#" className="text-decoration-none">60 days challange</a><br/>
                    <a href="#" className="text-decoration-none">IPO</a><br/>
                    <a href="#"className="text-decoration-none">Referral Program</a><br/>
                </div>
                <div className="col">
                    <p><i class="fa fa-circle-thin" aria-hidden="true"></i> Coins</p>
                    <br/>
                    <a href="#"className="text-decoration-none">Understanding Mutual funds</a><br/>
                    <a href="#" className="text-decoration-none">About coin</a><br/>
                    <a href="#" className="text-decoration-none">Staring an SIP</a><br/>
                    <a href="#" className="text-decoration-none">Manage Portfolio</a><br/>
                    <a href="#" className="text-decoration-none">Coin App</a><br/>
                    <a href="#" className="text-decoration-none">Moving to coin</a><br/>
                </div>
            </div>
        </div>
    )
}

export{Createticket}