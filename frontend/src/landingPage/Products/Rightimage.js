import React from "react"
function RightSection({title,description,learnMore,kiteConnect,imageSrc}){
    return(
        <div className="container " style={{marginTop:"100px"}}>
            <div className="row">
                <div className="col-6" >
                    <div style={{marginTop:"180px"}}>
                    <h2>{title}</h2>
                    <p>{description}</p>
                    {learnMore && (<a href={learnMore}>Learn More <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
                    </a>)}
                    {kiteConnect &&(<a href={kiteConnect}>Kite connect <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
                    </a>)}
                    </div>
                </div>


                <div className="col-6">
                   <a href="#" ><img src={imageSrc} style={{marginLeft:"50px"}}/></a>
                </div>
            </div>
        </div>
    )
}

export{RightSection}