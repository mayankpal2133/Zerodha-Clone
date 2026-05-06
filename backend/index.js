require("dotenv").config();


const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = process.env.PORT||3002;
const uri = process.env.MONGO_URL
const jwt = require("jsonwebtoken");
const SECRET = "MAYANK_SECRET_KEY"; 

const {watchlistModel} = require("./Model/WatchListModel");
const {HoldingModel} = require("./Model/HoldingsModel");
const {positionsModel} = require("./Model/PositionsModel");
const {loginModel} = require("./Model/LoginModel");
const {OrdersModel} = require("./Model/OrdersModel");
const {placeOrderModel} = require("./Model/placeOrderModel");
const {fundsModel} = require("./Model/fundModel");
const bodyParse = require("body-parser");
const cors = require("cors");
const { holdings } = require("../dashbord/src/data");
app.use(express.json())
app.use(cors());
app.use(bodyParse.json());
app.listen(port,async()=>{
    console.log("app started!");
    const db=await mongoose.connect(uri); 
    console.log(db.connection.host)

});



app.get("/Holdings",async(req,res)=>{
    let allHoldings = await HoldingModel.find({});
    res.json(allHoldings);

});

app.get("/Positions",async(req,res)=>{
    let allPositions = await positionsModel.find({});
    res.json(allPositions);
})


app.post("/Orders",async(req,res)=>{
    console.log(req.body)
    let newOrder = new OrdersModel({
        stockName:req.body.stockName,
        qty:req.body.qty,
        price:req.body.price,
        mode:req.body.mode
    });
    await newOrder.save();

})

app.get("/allOrders",async(req,res)=>{
    let ordersData = await OrdersModel.find({});
    res.json(ordersData);
}) 

app.post("/login", (req, res) => {
  const { email, password } = req.body;
  console.log(email,password)

  // Simple check (real me DB check hoga)
  if (email === "test@gmail.com" && password === "1234") {
    const user = { email };
    const token = jwt.sign(user, SECRET, { expiresIn: "1h" });
    return res.json({ token });
  }

  return res.status(401).json({ message: "Invalid credentials" });
});

app.get("/verify", (req, res) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    res.json({ user });
  });
});

//get funds data

app.get("/funds",async(req,res)=>{
    let fundsData = await fundsModel.find({});
    res.json(fundsData);
})

app.post("/watchlistPriceCheck",async(req,res)=>{
    let obj = await watchlistModel.find({name:req.body.name});
    console.log(obj[0].price)
    res.send(obj[0].price);
})

app.post("/addHoldings",async(req,res)=>{
    let avg = 0;
    let net = "";
    let day = "";
    if(req.body.name == "ONGC"){
          avg=105,
          net="-0.02",
          day="-2.1"
    }
    if(req.body.name=="HINDUNILVR"){
        avg = 233.85;
        net = "+3.49";
        day = "+0.21%"
    }
    if(req.body.name== "BHARTIARTL"){  
    price= 541.15, 
      avg= 538.05,
       net= "+0.58%",
      day="+2.99%"
       }
       if(req.body.name== "HDFCBANK"){   
    avg= 1383.4,
    price= 1522.35,
    net= "+10.04%",
    day= "+0.11%"
       }
       if(req.body.name== "INFY"){   
      
    avg= 1350.5,
    price= 1555.45,
    net= "+15.18%",
    day= "-1.60%"
       }
       if(req.body.name== "ITC"){   
      
    avg= 202.0,
    price= 207.9,
    net= "+2.92%",
    day= "+0.80%"
       }
       if(req.body.name== "KPITTECH"){   
      
    avg= 250.3,
    price= 266.45,
    net= "+6.45%",
    day= "+3.54%"
       }
       if(req.body.name== "M&M"){   
      
    avg= 809.9,
    price= 779.8,
    net= "-3.72%",
    day= "-0.01%"
       }
       if(req.body.name== "RELIANCE"){   
      
    avg= 2193.7,
    price= 2112.4,
    net= "-3.71%",
    day= "+1.44%"
       }
       if(req.body.name== "SBIN"){   
      
    avg= 324.35,
    price= 430.2,
    net= "+32.63%",
    day= "-0.34%"
       }
       if(req.body.name== "SGBMAY29"){   
      
    avg= 4727.0,
    price= 4719.0,
    net= "-0.17%",
    day= "+0.15%"
       }
       if(req.body.name== "TATAPOWER"){   
      
    avg= 104.2,
    price= 124.15,
    net= "+19.15%",
    day= "-0.24%"
       }
       if(req.body.name== "TCS"){   
      
    avg= 3041.7,
    price= 3194.8,
    net= "+5.03%",
    day= "-0.25%"
       }
       if(req.body.name== "WIPRO"){   
      
    avg= 489.3,
    price= 577.75,
    net= "+18.08%",
    day= "+0.32%"
       }

    let holdingSaver = new HoldingModel({
      name:req.body.name,
      qty:req.body.qty,
      price:req.body.price,
      avg:avg,
      net:net,
      day:day
    });
      await holdingSaver.save();
      
      res.send("done saved!")
})



app.post("/allFunds",async(req,res)=>{
    let placeOrder = new placeOrderModel({
          name:req.body.name,
          qty:req.body.qty,
           price:req.body.price,
           s_status:"PENDING"
    });
    await placeOrder.save();
    res.send("Ok")
});


app.get("/showFunds",async(req,res)=>{
  let data = await placeOrderModel.find({});
  res.json(data);
})

app.post("/sellWindowData",async(req,res)=>{
  let {totalStockSellNo,stockName} = req.body;
  let totalPriceStockSold = 0;
  
  console.log(`Wanted to sell ${totalStockSellNo} of ${stockName}`);
  let holdingsDataArr = await HoldingModel.find({});
  console.log(holdingsDataArr);
  for(let i=0;i<holdingsDataArr.length;i++){
    if(holdingsDataArr[i].name == stockName && holdingsDataArr[i].qty == totalStockSellNo){
      totalPriceStockSold = holdingsDataArr[i].price*totalStockSellNo;
       await HoldingModel.deleteOne({name:stockName,qty:totalStockSellNo});

       
       let fundsData = await fundsModel.find({});

       await fundsModel.updateOne({},{$set:{
        margin_available:fundsData[0].margin_available+totalPriceStockSold,
        current_value:fundsData[0].current_value-totalPriceStockSold,
        investment:fundsData[0].investment-totalPriceStockSold,
        p_and_l:(fundsData[0].current_value-totalPriceStockSold)-(fundsData[0].investment-totalPriceStockSold)
       }});
       break;
    }
    if(holdingsDataArr[i].name == stockName && holdingsDataArr[i].qty > totalStockSellNo){
      totalPriceStockSold = totalStockSellNo*holdingsDataArr[i].price;
       let stocksLeft = holdingsDataArr[i].qty-totalStockSellNo;
       await HoldingModel.deleteOne({name:holdingsDataArr[i].name,qty:holdingsDataArr[i].qty});
       let avg = 0;
  let net = 0;
  let day = 0;
  
       if(holdingsDataArr[i].name === "HINDUNILVR"){ 
     price= 2417.4
         avg= 2335.85,
         net= "+3.49%",
        day = "+0.21%"
        console.log(avg,net,day)
       }
       if(holdingsDataArr[i].name === "BHARTIARTL"){  
    price= 541.15, 
      avg= 538.05,
       net= "+0.58%",
      day="+2.99%"
       }
       if(holdingsDataArr[i].name === "HDFCBANK"){   
    avg= 1383.4,
    price= 1522.35,
    net= "+10.04%",
    day= "+0.11%"
       }
       if(holdingsDataArr[i].name === "INFY"){   
      
    avg= 1350.5,
    price= 1555.45,
    net= "+15.18%",
    day= "-1.60%"
       }
       if(holdingsDataArr[i].name === "ITC"){   
      
    avg= 202.0,
    price= 207.9,
    net= "+2.92%",
    day= "+0.80%"
       }
       if(holdingsDataArr[i].name === "KPITTECH"){   
      
    avg= 250.3,
    price= 266.45,
    net= "+6.45%",
    day= "+3.54%"
       }
       if(holdingsDataArr[i].name === "M&M"){   
      
    avg= 809.9,
    price= 779.8,
    net= "-3.72%",
    day= "-0.01%"
       }
       if(holdingsDataArr[i].name === "RELIANCE"){   
      
    avg= 2193.7,
    price= 2112.4,
    net= "-3.71%",
    day= "+1.44%"
       }
       if(holdingsDataArr[i].name === "SBIN"){   
      
    avg= 324.35,
    price= 430.2,
    net= "+32.63%",
    day= "-0.34%"
       }
       if(holdingsDataArr[i].name === "SGBMAY29"){   
      
    avg= 4727.0,
    price= 4719.0,
    net= "-0.17%",
    day= "+0.15%"
       }
       if(holdingsDataArr[i].name === "TATAPOWER"){   
      
    avg= 104.2,
    price= 124.15,
    net= "+19.15%",
    day= "-0.24%"
       }
       if(holdingsDataArr[i].name === "TCS"){   
      
    avg= 3041.7,
    price= 3194.8,
    net= "+5.03%",
    day= "-0.25%"
       }
       if(holdingsDataArr[i].name === "WIPRO"){   
      
    avg= 489.3,
    price= 577.75,
    net= "+18.08%",
    day= "+0.32%"
       }
console.log(avg,net,day)
       let newAdder = new HoldingModel({
          name:stockName,
          qty:stocksLeft,
          price:holdingsDataArr[i].price,
          avg:avg,
          net:net,
          day:day
       });
       await newAdder.save();

       let fundsData = await fundsModel.find({});

       await fundsModel.updateOne({},{$set:{
        margin_available:fundsData[0].margin_available+totalPriceStockSold,
        current_value:fundsData[0].current_value-totalPriceStockSold,
        investment:fundsData[0].investment-totalPriceStockSold,
        p_and_l:(fundsData[0].current_value-totalPriceStockSold)-(fundsData[0].investment-totalPriceStockSold)
       }})
       break;
    }
  }

});

app.post("/updateFundsData",async (req,res)=>{
   
    await fundsModel.updateOne({},{$set:{
      margin_available:req.body.margin_available,
      current_value:req.body.current_value,
      investment:req.body.investment,
      p_and_l:req.body.p_and_l
    }});
    
})

// app.get("/allWatchlist",async(req,res)=>{
//   let watchlistData = [
//   {
//     name: "INFY",
//     price: 1555.45,
//     percent: "-1.60",
//     isDown: true,
//   },
//   {
//     name: "ONGC",
//     price: 116.8,
//     percent: "-0.09",
//     isDown: true,
//   },
//   {
//     name: "TCS",
//     price: 3194.8,
//     percent: "-0.25",
//     isDown: true,
//   },
//   {
//     name: "KPITTECH",
//     price: 266.45,
//     percent: "3.54",
//     isDown: false,
//   },
//   {
//     name: "QUICKHEAL",
//     price: 308.55,
//     percent: "-0.15",
//     isDown: true,
//   },
//   {
//     name: "WIPRO",
//     price: 577.75,
//     percent: "0.32",
//     isDown: false,
//   },
//   {
//     name: "M&M",
//     price: 779.8,
//     percent: "-0.01",
//     isDown: true,
//   },
//   {
//     name: "RELIANCE",
//     price: 2112.4,
//     percent: "1.44",
//     isDown: false,
//   },
//   {
//     name: "HUL",
//     price: 512.4,
//     percent: "1.04",
//     isDown: false,
//   },
// ];  
//     watchlistData.forEach((el)=>{
//       console.log(el)
//       let watchlistSaver = new watchlistModel({
//         name:el.name,
//         price:el.price,
//         percent:el.percent,
//         isDown:el.isDown
//       });

//        watchlistSaver.save();
       
//     })
//     res.send("ok")
// })



// app.get("/allFunds",async(req,res)=>{
//   let fundsData = new fundsModel({
//     margin_available:3740,
//     current_value:31430,
//     investment:29890,
//     p_and_l:1553
//   });
//   await fundsData.save()
//   res.send("Funds data saved!");
// })















// app.get("/addHoldings",(req,res)=>{ 
//  let holdings = [
//   {
//     name: "BHARTIARTL",
//     qty: 2,
//     avg: 538.05,
//     price: 541.15,
//     net: "+0.58%",
//     day: "+2.99%",
//   },
//   {
//     name: "HDFCBANK",
//     qty: 2,
//     avg: 1383.4,
//     price: 1522.35,
//     net: "+10.04%",
//     day: "+0.11%",
//   },
//   {
//     name: "HINDUNILVR",
//     qty: 1,
//     avg: 2335.85,
//     price: 2417.4,
//     net: "+3.49%",
//     day: "+0.21%",
//   },
//   {
//     name: "INFY",
//     qty: 1,
//     avg: 1350.5,
//     price: 1555.45,
//     net: "+15.18%",
//     day: "-1.60%",
//     isLoss: true,
//   },
//   {
//     name: "ITC",
//     qty: 5,
//     avg: 202.0,
//     price: 207.9,
//     net: "+2.92%",
//     day: "+0.80%",
//   },
//   {
//     name: "KPITTECH",
//     qty: 5,
//     avg: 250.3,
//     price: 266.45,
//     net: "+6.45%",
//     day: "+3.54%",
//   },
//   {
//     name: "M&M",
//     qty: 2,
//     avg: 809.9,
//     price: 779.8,
//     net: "-3.72%",
//     day: "-0.01%",
//     isLoss: true,
//   },
//   {
//     name: "RELIANCE",
//     qty: 1,
//     avg: 2193.7,
//     price: 2112.4,
//     net: "-3.71%",
//     day: "+1.44%",
//   },
//   {
//     name: "SBIN",
//     qty: 4,
//     avg: 324.35,
//     price: 430.2,
//     net: "+32.63%",
//     day: "-0.34%",
//     isLoss: true,
//   },
//   {
//     name: "SGBMAY29",
//     qty: 2,
//     avg: 4727.0,
//     price: 4719.0,
//     net: "-0.17%",
//     day: "+0.15%",
//   },
//   {
//     name: "TATAPOWER",
//     qty: 5,
//     avg: 104.2,
//     price: 124.15,
//     net: "+19.15%",
//     day: "-0.24%",
//     isLoss: true,
//   },
//   {
//     name: "TCS",
//     qty: 1,
//     avg: 3041.7,
//     price: 3194.8,
//     net: "+5.03%",
//     day: "-0.25%",
//     isLoss: true,
//   },
//   {
//     name: "WIPRO",
//     qty: 4,
//     avg: 489.3,
//     price: 577.75,
//     net: "+18.08%",
//     day: "+0.32%",
//   },
// ];
//     holdings.forEach((item)=>{
//       let newHolding = new HoldingModel({
//       name:item.name,
//       qty:item.qty,
//       avg:item.avg,
//       price:item.price,
//       net:item.net,
//       day:item.day
//       });

//       newHolding.save();
//     });
//     res.send("Done!")
// });

// app.get("/allPositions",async(req,res)=>{
//     let positions = [
//   {
//     product: "CNC",
//     name: "EVEREADY",
//     qty: 2,
//     avg: 316.27,
//     price: 312.35,
//     net: "+0.58%",
//     day: "-1.24%",
//     isLoss: true,
//   },
//   {
//     product: "CNC",
//     name: "JUBLFOOD",
//     qty: 1,
//     avg: 3124.75,
//     price: 3082.65,
//     net: "+10.04%",
//     day: "-1.35%",
//     isLoss: true,
//   },
// ];

//     positions.forEach((item)=>{
//         let newPosition = new positions({
//             product:item.product,
//             name:item.name,
//             qty:item.qty,
//             avg:item.avg,
//             price:item.price,
//             net:item.net,
//             day:item.day,
//             isLoss:item.isLoss
//         });
//         newPosition.save();
//     });
//     res.send("Done!")
// })