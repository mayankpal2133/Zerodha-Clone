import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import {Home} from "./Home"
import { CheckLogin } from './checkLogin';
import { BrowserRouter,Route,Routes} from 'react-router-dom';
import { positions } from './data';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
    <Home/>
    </BrowserRouter>
  </React.StrictMode>
);

