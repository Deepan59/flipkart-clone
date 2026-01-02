import React from 'react'
import Navbar from './Navbar'
import Products from './products'
import Carousel from './Carousel'
import Bestsell from './Bestsell'
import Topdeals from './Topdeals'
import About from './About'
import Contact from './contact'
function Home() {
  return (
    <div>
        <Navbar/>
        <Products/>
        <Carousel/>
        <Bestsell/>
        <Topdeals/>
        <About/>
        <Contact/>
    </div>
  )
}

export default Home