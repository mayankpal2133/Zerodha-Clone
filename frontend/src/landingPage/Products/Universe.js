import React from "react";

function Universe(){
    return(
        <div className="container">
            <div className="text-center text-muted">
            <h4 className="mb-5">Want to know more about our technology stack? Check out the <a href="#" className="text-decoration-none"> Zerodha.tech </a> blog.</h4>
            <h3 className="mb-4">The Zerodha Universe</h3>
            <p>Extend your trading and investment experience even further with our partner platforms</p>
            </div>
            <div className="row">
            <div className="col" style={{marginTop:"50px"}}>
                <a href=""><img src="/media/imags/zerodhaFundhouse.png" style={{width:"200px", height:"70px"}} className="d-block mx-auto"/></a>
                <p className="text-center text-muted">Our assest management venture that is creating simple and transparent index funds to help you save for goals.</p>

                <a href=""><img src="/media/imags/streakLogo.png" style={{width:"200px", height:"70px"}} className="d-block mx-auto"/></a>
                <p className="text-center text-muted">Systematic trading platform that allows you to create and backtest strategies without coding</p>
            </div>
            <div className="col" style={{marginTop:"50px"}}>
                <a href=""><img src="/media/imags/sensibullLogo.svg" style={{width:"200px", height:"70px"}} className="d-block mx-auto"/></a>
                <p className="text-center text-muted">Options trading paltform that lets you create strategies, analyze positions,and examine data points like open interest,FII/DII,and more.</p>

                <a href=""><img src="/media/imags/smallcaseLogo.png" style={{width:"200px", height:"70px"}} className="d-block mx-auto"/></a>
                <p className="text-center text-muted">Thematic investing platform that helps you invest in diversified baskets of stocks on ETFs.</p>
            </div>
            <div className="col" style={{marginTop:"50px"}}>
                <a href=""><img src="/media/imags/tijori.svg" style={{width:"200px", height:"70px"}} className="d-block mx-auto"/></a>
                <p className="text-center text-muted">Inestment research platform that offer detailed insights on stocks,sectors,supply chains, and more.</p>

                <a href=""><img src="/media/imags/dittoLogo.png" style={{width:"200px", height:"70px"}} className="d-block mx-auto"/></a>
                <p className="text-center text-muted">Personalized advice on life and health insurance.No spam and no mis-selling.</p>
            </div>
            </div>
            <button className="btn-primary btn d-block mx-auto mt-5 fs-5" style={{height:"60px", width:"200px"}} >Sign up for free</button>
        </div>
    )
}

export{Universe}