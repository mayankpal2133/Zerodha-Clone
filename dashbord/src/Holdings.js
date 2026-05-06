
import React,{useState,useEffect} from "react";
import axios from "axios"

import { ChartV } from "./VerticalChart";

function Holdings() {
  const [allHoldings,updateHoldings] = useState([]);
  const [allFunds,updateFunds]=useState([]);
  useEffect(()=>{
    axios.get("http://localhost:3002/Holdings")
    .then((res)=>{
      updateHoldings(res.data);
    })
    axios.get("http://localhost:3002/funds")
    .then((res)=>{
        updateFunds(res.data);
    })
  },[])

    const labels = allHoldings.map((el)=>{return el.name })
    console.log(labels)
   const data = {
    labels,
    datasets: [
      {
        label: 'Names',
        data: allHoldings.map((el)=>el.price),
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
      }]
    }
  return (
    <div >
      
                  
      <p className="fs-2 mt-5">Holdings ({allHoldings.length})</p>

      <table className="table table-striped table-bordered holdingsTable" style={{ width: "100%", textAlign: "center" }}>
        
        <thead>
          <tr className="text-muted">
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg. Cost</th>
            <th>LTP</th>
            <th>Cur. Val</th>
            <th>P&amp;L</th>
            <th>Net Chg</th>
            <th>Day Chg</th>
          </tr>
        </thead>

        <tbody>
          {allHoldings.map((stock, index) => {
            const curValue = stock.price * stock.qty;
            const isProfit = curValue - stock.avg * stock.qty >=0;
            const ProfClass = isProfit ? "profit":"loss";
            const dayClass = stock.isLoss ? "loss":"profit";

            return (
              <tr key={index} style={{ color: isProfit ? "green" : "red" }}>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td>{curValue.toFixed(2)}</td>
                <td className={ProfClass}>{(curValue-stock.avg*stock.qty).toFixed(2)}</td>
                <td className={ProfClass}>{stock.net}</td>
                <td className={dayClass}>{stock.day}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
          <div className="container">
      <div className="row">
        <div className="col-4 mt-5">
            <p className="fs-2">{(allFunds?.[0]?.investment ?? 0).toFixed(2)}.</p>
            <p style={{marginTop:"-20px"}}>55</p>
            <p>Total Investment</p>
        </div>
        <div className="col-4 mt-5">
            <p className="fs-2">{(allFunds?.[0]?.current_value ?? 0).toFixed(2)}.</p>
            <p style={{marginTop:"-20px"}}>95</p>
            <p>Current Value</p>
        </div>
        <div className="col-4">
        <div className="mt-5 d-flex" style={{color:"green"}}>
            <p className="fs-2">{(allFunds?.[0]?.p_and_l ?? 0).toFixed(2)}.</p>
            <p className="mt-3">(+5.20%)</p>
             </div>
             <p className="mt-3">P&L</p>
        </div>
            
      </div>
      </div>
      <ChartV data={data}/>
    </div>
  );
}

export { Holdings };
