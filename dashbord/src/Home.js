import React, { useState } from "react";
import { Topbar } from "./TopBar";
import { Holdings } from "./Holdings";
import { Navbar } from "./NavBar";
import { Dashbord } from "./DashBord";
import { Orders } from "./Orders";
import { Positions } from "./Positions";
import { Route, Routes } from "react-router-dom";
import { Funds } from "./Funds";
import { Apps } from "./Apps";
import { Watchlist } from "./Watchlist";
import { BuyWindow } from "./BuyWindow";
import { SellWindow } from "./SellWindow";

function Home(){
    const [isBuyWindow,setBuyWindow]=useState(false);
    const [isSellWindow,setSellWindow]=useState(false);
    const [stockName2,setStockName]=useState("");
    function updateValueBuyWindow(){
        setBuyWindow(!isBuyWindow);
    }
    function updateValueSellWindow(){
        setSellWindow(!isSellWindow);
    }
    function handelStockName(data){
        console.log(data)
        setStockName(data);
    }
    return(
        <div className="container" >
            <div className="row">
                <div className="col-4">
                    <Topbar/>
                    <Watchlist clickedBuyWindow={()=>updateValueBuyWindow()} stockName={handelStockName} clickSellWindow={()=>updateValueSellWindow()}/>

                </div>
                    <div
                                 style={{
                                  width: "0px",           
                                    height: "100vh",        
                                 borderLeft: "1px solid black", 
                                  marginLeft: "0",
                                 }}
                    ></div>
                    

                <div className="col-7">
                    <Navbar/>
                {isSellWindow && (<div className="text-center" style={{position:"absolute", marginTop:"400px"}}  ><SellWindow StockName={stockName2}/></div>)}
                   {isBuyWindow && (<div className="text-center" style={{position:"absolute", marginTop:"400px"}}  ><BuyWindow StockName={stockName2}/></div>)}
                    <Routes>
                    <Route path="/" element={<Dashbord/>}></Route>
                    <Route path="/Orders" element={<Orders/>}></Route>
                    <Route path="/Holdings" element={<Holdings/>}></Route>
                    <Route path="/Positions" element={<Positions/>}></Route>
                    <Route path="/Funds" element={<Funds/>}></Route>
                    {/* <Route path="/Apps" element={<Apps/>}></Route> */}
                    </Routes>   
                                 
                </div>
            </div>
               
        </div>
    )
}

export{Home}



