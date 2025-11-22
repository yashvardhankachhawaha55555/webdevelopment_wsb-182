import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Outlet, Route } from 'react-router'
import Rootlayout from './Component/Rootlayout'
import Home from './Component/Home'
import AboutUs from './Component/AboutUs'
import { Routes } from 'react-router'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Cards from './Component/Cards'
import Header from './Component/Common/Header'
import ProductListing from './Component/ProductListing'


createRoot(document.getElementById('root')).render(
  <>
    <BrowserRouter>
      <Routes>
      <Route element= { <Rootlayout/> }>
          <Route path='/' element={ <Home/> }/>
          <Route path='/about-us' element={ <AboutUs/> }/>
          <Route path='products/:category?' element={ <ProductListing/>}/>
      </Route>
      </Routes>
    </BrowserRouter>
    

  </>
)
