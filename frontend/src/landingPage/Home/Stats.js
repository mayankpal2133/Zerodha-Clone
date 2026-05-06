import React from "react";

function Stats(){
    return(
        <div className="container " style={{marginTop:"100px"}}>
            <div className="row">
                <div className="col-6">
                    <h1 className="mb-5">Trust with confidence</h1>
                    <h2>Customer-first always</h2>
                    <p className="text-muted">That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
                    <h2 className="mt-5">No spam or gimmicks</h2>
                    <p className="text-muted">No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.</p>
                    <h2 className="mt-5">The Zerodha universe</h2>
                    <p className="text-muted">Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
                    <h2 className="mt-5">Do better with money</h2>
                    <p className="text-muted">With initiatives like <a href="">Nudge</a> and <a href="">Kill Switch</a>, we don't just facilitate transactions, but actively help you do better with your money.</p>
                </div>

                <div className="col-6">
                    <img src="/media/imags/ecosystem.png" style={{width:"600px"}}></img>

                    <div className="text-center">
                        <a href="" style={{marginRight:"10px"}}>Explore our products <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                         <a href="" style={{marginLeft:"20px"}}>Try kite demo <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>

                    </div>
                </div>

            </div>
        </div>
    )
}

export{Stats}