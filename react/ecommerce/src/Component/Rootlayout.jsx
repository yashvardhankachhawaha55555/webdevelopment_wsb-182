import React from 'react'
import Header from './Common/Header'
import Footer from './Common/Footer'
import { Outlet } from 'react-router'
import Cards from './Cards'

export default function Rootlayout() {
  return (
    <div>
      
      <Header></Header>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  )
}
