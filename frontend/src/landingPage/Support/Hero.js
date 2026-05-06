import React from "react";

function Hero(){
        return(
            <div className="container"> 
                    <div className="row " style={{backgroundColor:"rgb(56,126,209)", height:"300px"}}>
                        <div style={{display:"flex"}}>
                        <p className="fs-4">Support Portal</p>
                        <a href="#" style={{marginLeft:"900px", color:"white"}} className="fs-5">Track Ticket</a>
                        </div>


                        <div className="col">
                            <h4>Search for an answer or Browse help topic to create a ticket</h4>
                            <input placeholder="Eg: How do i active F&O,why is my order getting rejected.." style={{height:"50px", width:"500px", border:"none"}}></input><br/>
                            <a href="#" style={{color:"white", marginLeft:"5px"}}>Track account opening</a>
                            <a href="#" style={{color:"white", marginLeft:"5px"}}>Track segment activation</a>
                            <a href="#" style={{color:"white", marginLeft:"5px"}}>Intraday</a><br/>
                            <a href="#" style={{color:"white", marginLeft:"5px"}}>margins</a>
                            <a href="#" style={{color:"white", marginLeft:"5px"}}>Kite user manual</a>
                        </div>
                        <div className="col">
                            <h5>Featured</h5>
                            <ol type="1">
                                <li><a href="#" style={{color:"white", marginLeft:"5px"}}>Current Takeovers and Delisting - January 2024</a></li>
                                <li><a href="#" style={{color:"white", marginLeft:"5px"}}>Latest intraday leverages - MIS & Co</a></li>
                            </ol>
                        </div>

                    </div>
            </div>
        )
}

export{Hero}