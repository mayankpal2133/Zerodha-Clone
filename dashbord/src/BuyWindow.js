import React, {useState } from "react";
import { watchlist } from "./data";
import axios from "axios"
import { useEffect } from "react";

function BuyWindow({StockName}){
    const [stockQty,setStockQty] = useState(1);
    const [stockPrice,setStockPrice] = useState(0.0);
    const [isGoToHolding,setGoToHolding] = useState(false);
    const [watchlist,setWatchlist] = useState();
    const [funds,setFunds] = useState({});
    const [isInsufficientBalance,setInsufficientBalance] = useState(false);
    const handelStockQty = (stockQtyValue)=>{
        setStockQty(parseInt(stockQtyValue));
    }
    const handelStockPrice = (stockPriceValue)=>{
        setStockPrice(parseFloat(stockPriceValue));
    }

    useEffect(()=>{
        axios.get("http://localhost:3002/funds")
        .then((res)=>{
            setFunds(res.data);
        })
    },[])

    const handelOrderConnection = ()=>{
        axios.post("http://localhost:3002/watchlistPriceCheck",{
            name:StockName
        }).
        then((res)=>{
            console.log(res.data)
            setWatchlist(res.data);
            checkPrice(res.data);
        })
    }

    function checkPrice (data){
        console.log("ran",data)
        console.log("stock:",typeof (stockPrice))
        if(data === stockPrice){
            if(funds[0].margin_available >= stockPrice*stockQty){
                axios.post("http://localhost:3002/addHoldings",{
                    name:StockName,
                    qty:stockQty,
                    price:stockPrice
                })
                .then((res)=>{
                    console.log(res.data);
                   let current_value=funds[0].current_value+stockPrice*stockQty;
                   let investment=funds[0].investment+stockPrice*stockQty;
                    axios.post("http://localhost:3002/updateFundsData",{
                      margin_available:funds[0].margin_available-stockPrice*stockQty,
                      current_value:current_value,
                      investment:investment,
                      p_and_l:current_value-investment
                    })
                    .then((res)=>{
                      console.log("Funds data updated!");
                    })
                })
            }
            else{
                    openPopupInsufficientBalance()
            }
        }
        if(data>stockPrice){
          axios.post("http://localhost:3002/allFunds",{
            name:StockName,
            qty:stockQty,
            price:stockPrice
          })
          .then((res)=>{
            console.log("Order Placed!!");
          })
        }
    }
 function openPopupInsufficientBalance(){
        setInsufficientBalance(true);
 }

 function closePopupInsufficientBalance(){
    setInsufficientBalance(false);
 }
        
        
        
    
    return(
        <div className="Container buyWindow mt-4">
            {isInsufficientBalance && showInsufficientBalancePopUp(closePopupInsufficientBalance={closePopupInsufficientBalance})}
            
            <div className="row ">
                <div className="d-flex" style={{}}>
                    
                    <input placeholder="Enter Qty." name="qty" type="number" onChange={(e)=> handelStockQty(e.target.value) } ></input>
                    <input placeholder="Enter price." name="price" type="number" style={{marginLeft:"5px"}} onChange={(e)=>handelStockPrice(e.target.value)} ></input>
                </div>
                <div className="mt-3">

                    <button className="btn btn-primary" onClick={handelOrderConnection} >Buy</button>
                    <button className="btn btn-primary" style={{marginLeft:"20px", backgroundColor:"red", borderColor:"red"}}>Cancel</button>
                </div>
            </div>
        </div>
    )
}

export{BuyWindow}


//  axios.post("http://localhost:3002/Orders",{
//             stockName:StockName,
//             qty:stockQty,
//             price:stockPrice,
//             mode:"BUY"
//         })
//         .then((res)=>{
//             console.log(res.data)

//         })
//         .catch(()=>{
//             console.log("Cant send data")
//         })



function showInsufficientBalancePopUp({ closePopupInsufficientBalance }) {
  return (
    <div
      style={{
        position: "fixed",          // center screen par laye ga
        top: "0",
        left: "0",
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "rgba(0, 0, 0, 0.4)", // behind overlay dim effect
        zIndex: 999,
      }}
    >
      <div
        style={{
          width: "500px",
          height: "300px",
          border: "2px solid rgba(255,255,255,0.3)",
          borderRadius: "15px",
          backdropFilter: "blur(12px)",
          background: "rgba(255,255,255,0.2)", // GLASS
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          fontWeight: "bold",
          color: "white",
          boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
        }}
      >
        <p style={{ fontSize: "22px", textAlign: "center" }}>
          You have Insufficient Balance.
        </p>

        <button
          onClick={closePopupInsufficientBalance}
          style={{
            marginTop: "20px",
            padding: "10px 25px",
            backgroundColor: "red",  // Button red jaisa bola tha
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          OK
        </button>
      </div>
    </div>
  );
}
