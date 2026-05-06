// import axios from "axios";
// import React, { useEffect, useState } from "react";

// function Orders(){
//     const [placeOrderData,setPlaceOrderData] = useState([]);
//     useEffect(()=>{
//         axios.get("http://localhost:3002/showFunds")
//         .then((res)=>{
//             setPlaceOrderData(res.data);
//         })
//     },[])
//     return(
//         <table>
//             <thead>
//             <th>Stock Name</th>
//             <th>Qty.</th>
//             <th>Price</th>
//             <th>Purchase Status</th>
//             </thead>
//             <tbody>
//                 {placeOrderData.map((el)=>{
//                     return(
//                     <tr>
                        
//                         <td>{el.name}</td>
//                         <td>{el.qty}</td>
//                         <td>{el.price}</td>
//                         <td>{el.s_status}</td>
//                     </tr>)
//                 })}
//             </tbody>
//         </table>
//     )
// }

// export{Orders}


import axios from "axios";
import React, { useEffect, useState } from "react";

function Orders() {
    const [placeOrderData, setPlaceOrderData] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:3002/showFunds")
        .then((res) => {
            setPlaceOrderData(res.data);
        })
    }, []);

    return (
        <div className="p-6">

            <div className="overflow-x-auto rounded-xl shadow-md">
                <table className="min-w-full bg-white">
                    <thead>
                        <tr className="bg-gray-100 text-left">
                            <th className="px-6 py-3 text-gray-700 font-semibold">Stock Name</th>
                            <th className="px-6 py-3 text-gray-700 font-semibold">Qty</th>
                            <th className="px-6 py-3 text-gray-700 font-semibold">Price</th>
                            <th className="px-6 py-3 text-gray-700 font-semibold">Purchase Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {placeOrderData.map((el, index) => (
                            <tr 
                                key={index} 
                                className="border-b hover:bg-gray-50 transition-all"
                            >
                                <td className="px-6 py-3 font-medium">{el.name}</td>
                                <td className="px-6 py-3">{el.qty}</td>
                                <td className="px-6 py-3">{el.price}</td>

                                <td 
                                    className={`px-6 py-3 font-semibold 
                                        ${el.s_status === "Success" ? "text-green-600" : "text-red-600"}
                                    `}
                                >
                                    {el.s_status}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export { Orders };
