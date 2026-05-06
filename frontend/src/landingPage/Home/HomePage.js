import React from "react";
import { Awards } from "./Awards";
import { Education } from "./Education";
import { Navbar } from "../Navbar";
import { Pricing } from "./Pricing";
import { Stats } from "./Stats";
import { Footer } from "../Footer";
import { Hero } from "./Hero";
import { OpenAccount } from "../OpenAccount";


function HomePage(){
    return(
        <>
        <Hero/>
        <Awards/>
        <Stats/>
        <Pricing/>
        <Education/>
        <OpenAccount/>
        </>
    )
}

export {HomePage}