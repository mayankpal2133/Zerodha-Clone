import React, { useEffect, useState } from "react";
import axios  from "axios";

function Positions(){
    const [allPosition,setPosition]=useState([]);
    useEffect(()=>{
        axios.get("http://localhost:3002/Positions")
        .then((res)=>{
            console.log(res.data)
            setPosition(res.data);
        })
    },[])
    return(
        <div>
            <p className="fs-2 mt-5">Positions ({allPosition.length})</p>
             
            <table style={{ borderCollapse: "separate", borderSpacing: "40px 10px" }}>
               
                <thead>
                    <th style={{borderBottom:"2px solid #000"}}>Product</th>
                    <th style={{borderBottom:"2px solid #000"}}>Instrument</th>
                    <th style={{borderBottom:"2px solid #000"}}>Qty</th>
                    <th style={{borderBottom:"2px solid #000"}}>Avg</th>
                    <th style={{borderBottom:"2px solid #000"}}>LTP</th>
                    <th style={{borderBottom:"2px solid #000"}}>P&L</th>
                    <th style={{borderBottom:"2px solid #000"}}>Chg</th>
                    
                </thead>
                <tbody>
                    {allPosition.map((stock,index)=>{
                        const curVal = stock.price * stock.qty;
                        const isProfit = curVal - stock.avg * stock.qty >=0.0;
                        const profClass = isProfit ? "profit":"loss";
                        const dayClass = stock.isLoss ? "loss":"profit";

                        return(
                            <tr key={index}>
                               <td style={{borderBottom:"2px solid #000"}}>{stock.product}</td> 
                               <td style={{borderBottom:"2px solid #000"}}>{stock.name}</td>
                               <td style={{borderBottom:"2px solid #000"}}>{stock.qty}</td>
                               <td style={{borderBottom:"2px solid #000"}}>{stock.avg}</td>
                               <td style={{borderBottom:"2px solid #000"}}>{stock.price}</td>
                              <td style={{borderBottom:"2px solid #000"}} className={profClass}>{(curVal-stock.avg*stock.qty).toFixed(2)}</td>
                                 <td className={dayClass} style={{borderBottom:"2px solid #000"}}>{stock.day}</td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}

export{Positions}