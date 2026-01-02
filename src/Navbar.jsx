import React, { useState } from 'react'
import logo from '../data/assets/flogo.png'
import { useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()
  const [data,setData]=useState("") 
  
  function option(){
    setData(
      <div className='threeDotPreferences'>
        <p>Notifications preferences</p>
        <p>24x7 CustomerCare</p>
        <p>Advertise</p>
        <p>Download App</p>
      </div>
    )
  }
  
  function deleted(){
      setData("")
  }
  return (
    <div>
      <div className='header'>
        <img className="logo" src={logo} alt="img" />
        <input list='dta' className="search" type="text" placeholder='Search for products,brands,more..' />
        <datalist id='dta'>
          <option value="Watch" />
          <option value="TV"/>
          <option value="Shoes"/>
          <option value="Smart phones"/>
          <option value="Earpods"/>
          <option value="Headphones"/>
          <option value="Coolers"/>
          <option value="Furnitures"/>
        </datalist>
        <div className='btns'>
          <button  onClick={()=>{navigate('/login')}}><i class="bi bi-person-circle"></i>Login</button>
          <button onClick={()=>{navigate('/cart')}}><i class="bi bi-cart"></i>Cart</button>
          <button><i class="bi bi-shop-window"></i>Become a seller</button>
          <button onClick={deleted} onMouseEnter={option} className='btn'><i class="bi bi-three-dots-vertical"></i></button>
         
        </div>
         
      </div>
      <p>{data}</p>
    </div>
  )
}

export default Navbar