import React from 'react'
import Navbar from './Navbar'
import {createBrowserRouter,RouterProvider} from 'react-router-dom'
import Login from './login'
import Home from './Home'
import Cart from './cart'
import CartPage from "./CartPage";

import BuyProjector from './BuyProjector'
import { useState } from 'react'
import Speaker from './Speaker'
import Monitor from './Monitor'
import Monitor2 from './Monitor2'
import Mirrorless from './Mirrorless'
function App() {
  const router = createBrowserRouter([
    {
      path:'/',
      element:<Login/>
    },
    {
      path:'/Home',
      element:<Home/>
    },
    {
      path:'/login',
      element:<Login/>
    },
    {
      path:'/projector',
      element:<BuyProjector />
    },
    {
      path:'/speaker',
      element:<Speaker/>
    },
    {
      path:'/Monitor',
      element:<Monitor/>
    },
    {
      path:'/Monitor2',
      element:<Monitor2/>
    },
    {
      path:'/Mirrorless',
      element:<Mirrorless/>
    },
    {
      path:'/cart',
      element:<CartPage/>
    }

  ])

  return (
    <div className='body'>
      <RouterProvider router={router}/>
     
    </div>
  )
}

export default App