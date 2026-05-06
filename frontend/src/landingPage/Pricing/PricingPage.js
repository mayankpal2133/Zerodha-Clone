import React from "react";
import { Hero } from "./Hero";
import { Brockerage } from "./Brockerage";
import { BrowserRouter,Route,Routes } from "react-router-dom";

function PricingPage(){
    return(
        <>
        <Hero/>
        <Brockerage/>
        </>
    )
}

export{PricingPage}