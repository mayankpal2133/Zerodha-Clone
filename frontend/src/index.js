import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { HomePage } from './landingPage/Home/HomePage';
import {Signup} from './landingPage/Signup/Signup';
import {BrowserRouter,Routes,Route} from "react-router-dom";
import { PricingPage } from './landingPage/Pricing/PricingPage';
import {AboutPage} from './landingPage/About/AnoutPage';
import {ProductPage} from './landingPage/Products/ProductPage';
import { SupportPage } from './landingPage/Support/SupportPage';
import { Navbar } from './landingPage/Navbar';
import { Footer } from './landingPage/Footer';
import { NotFound } from './landingPage/NotfoundPage';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
  <Navbar/>
  <Routes>
    <Route path="/" element={<HomePage/>}></Route>
    <Route path="/Signup" element={<Signup/>}></Route>
    <Route path='/About' element={<AboutPage/>}></Route>
    <Route path='/Products' element={<ProductPage/>}></Route>
    <Route path='/pricing' element={<PricingPage/>}></Route>
    <Route path='/support' element={<SupportPage/>}></Route>
    <Route path='*' element={<NotFound/>}></Route>
  </Routes>
  <Footer/>
  </BrowserRouter>
);

