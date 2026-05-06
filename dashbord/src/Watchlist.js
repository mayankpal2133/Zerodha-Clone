import React,{useState} from "react";
import { watchlist } from "./data";
import {Tooltip,Grow, Button} from "@mui/material"
import { KeyboardArrowDown , KeyboardArrowUp } from "@mui/icons-material";
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import SignalCellularAltOutlinedIcon from '@mui/icons-material/SignalCellularAltOutlined';

function Watchlist({clickedBuyWindow,stockName,clickSellWindow}) {
  return (
    <div>
        <hr style={{marginBottom:"-10px", width:"624px", marginLeft:"-193px"}}/>
      <div style={{ display: "flex" }}>
        
        <input
          placeholder="Search"
          style={{
            width: "120%",
            marginLeft: "-200px",
            border: "none",
            outline: "none",    
            fontSize: "16px",     
            padding: "5px", 
          }}
        />
        <p style={{ marginLeft: "10px", marginTop: "10px" }}>{watchlist.length}/50</p>
      </div>
      <hr style={{marginTop:"-5px", width:"624px", marginLeft:"-193px"}}/>

      
      {
        watchlist.map((stock,index)=>{
            return(
            <WatchlistItem stock={stock} index={index} clickedBuyWindow={clickedBuyWindow} stockName={stockName} clickSellWindow={clickSellWindow}/>
            );
        })
      }
      
    </div>
  );
}

export { Watchlist };


const WatchlistItem = ({ stock, index ,clickedBuyWindow,stockName,clickSellWindow}) => {
    let [ishover,updatehoverstatus]=useState(false);

    function isMouseEnter(){
        updatehoverstatus(true);
    }
    function isMouseExit(){
        updatehoverstatus(false)
    }
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between", 
        alignItems: "center",
        padding: "8px 20px",
        borderBottom: "1px solid #eee",  
      }} className={ishover?"hoverClass":"nonHoverClass"} onMouseEnter={isMouseEnter} onMouseLeave={isMouseExit}
    >
      {/* Left side: Stock name */}
      <p
        className={stock.isDown ? "down" : "up"}
        style={{
          margin: 0,
          fontWeight: "500",
          marginLeft:"-190px"
        }}
      >
        {stock.name}
      </p>

      {/* Right side: percent & price */}
      <div
        style={{
          display: "flex",
          gap: "50px", // 🔹 spacing between percent and price
          alignItems: "center",
        }}
      >
        <p style={{ margin: 0 }} className={stock.isDown?"down":"up"}>{stock.percent}</p>
        {stock.isDown? <KeyboardArrowDown style={{ color: "red" }} />:<KeyboardArrowUp style={{ color: 'green' }} />}
        <p style={{ margin: 0 }}>{stock.price}</p>
      </div>
      {ishover && (<WatchlistAction clickedBuyWindow={clickedBuyWindow} stock={stock} stockName={stockName} clickSellWindow={clickSellWindow}/>)}
    </div>
  );
};



const WatchlistAction=({clickSellWindow,clickedBuyWindow,stock,stockName})=>{
  return(
  <span style={{display:"flex"}} onMouseEnter={()=>stockName(stock.name)}>
    
    <Tooltip placement="top" arrow TransitionComponent={Grow} title="More">
      <Button style={{color:"grey"}}><MoreHorizIcon/></Button>
    </Tooltip>
    <Tooltip placement="top" arrow TransitionComponent={Grow} title="Analytics">
      <button style={{border:"none", backgroundColor:"#cccccc"}}><SignalCellularAltOutlinedIcon/></button>
    </Tooltip>
    
    <Tooltip placement="top" arrow TransitionComponent={Grow} title="Sell (S)">
      <Button className="action" style={{color:"red"}} onClick={clickSellWindow}>Sell</Button>
    </Tooltip>
    <Tooltip placement="top" arrow TransitionComponent={Grow} title="Buy (B)">
      <Button className="action" onClick={clickedBuyWindow}   >Buy</Button>
    </Tooltip>
  </span>
  )
}