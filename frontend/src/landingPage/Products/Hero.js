import React from "react";

function Hero(){
    return(
        <div className="container text-center " style={{marginTop:"100px"}}>
            <div className="row">
                <h3 className="mb-4">Zerodha Products</h3>
                <h4 className="mb-4 text-muted">Sleek, modern, and intuitive trading platforms</h4>
                <h5 className="text-muted">Check out our{" "} 
                    <a href="#" className="text-decoration-none">investment offerings 
                        <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
                     </a>
                </h5>
                <hr className="text-muted" style={{marginTop:"160px"}}/>
            </div>
        </div>
    )
}

export{Hero}