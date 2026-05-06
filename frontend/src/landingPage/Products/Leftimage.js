import React from "react";

function LeftSection({imageSrc,title,description,tryDemo,learnMore,coin,playStoreLink,appStoreLink,marginT}){
    return(
        <div className="container" style={{margin:"100px"}} >
            <div className="row">
                <div className="col-6">
                      <a href="#">  <img src={imageSrc} alt="img" style={{marginLeft:"50px"}}/></a>
                </div>
                <div className="col-6">
                    <div style={{marginTop:"50px"}}>
                    <h2>{title}</h2>
                    <p>{description}</p>
                    {tryDemo &&(<a href={tryDemo} style={{marginRight:"130px"}}>Try demo <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
                    </a>)}
                    {learnMore &&(<a href={learnMore}>Learn more <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
                    </a>)}
                    {coin &&(<a href={coin}>Coin <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
                    </a>)}
                   <br/> <a href={playStoreLink} ><img src="/media/imags/googlePlayBadge.svg" style={{marginTop:"40px", marginRight:"80px"}}/></a>
                    <a href={appStoreLink}><img src="/media/imags/appstoreBadge.svg" style={{marginTop:"40px"}}/></a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export{LeftSection}