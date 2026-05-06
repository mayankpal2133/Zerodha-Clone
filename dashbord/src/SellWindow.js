import axios from "axios";
import React, { useState } from "react";

function SellWindow({StockName}){
    const [stockQty,setQty] = useState();
    const [funds,setFunds] = useState({});
    

    function handelStockQty(stockQtyEntered){
        setQty(stockQtyEntered)
        console.log("12345.....",stockQty)

    }
    function sellWindowData(){
        axios.post("http://localhost:3002/sellWindowData",{
            totalStockSellNo:stockQty,
            stockName:StockName
        })
        .then((res)=>{
            console.log(res.data)
        })
    }
    return(
        
        <div className="Container buyWindow mt-4">
            
            <div className="row ">
                <div className="d-flex" style={{}}>
                    
                    
                    <input placeholder="Enter Qty." name="qty" type="number" onChange={(e)=> handelStockQty(e.target.value)}  ></input>
                </div>
                <div className="mt-3" style={{marginLeft:"-150px"}}>

                    <button className="btn btn-primary" onClick={sellWindowData}>Sell</button>
                    <button className="btn btn-primary" style={{marginLeft:"20px", backgroundColor:"red", borderColor:"red"}}>Cancel</button>
                </div>
            </div>
        </div>
    )
}

export {SellWindow}