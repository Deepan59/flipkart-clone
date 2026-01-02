import React, { useState } from 'react'
import Home from './Home'
import logo from '../data/assets/flogo.png'
import { useNavigate } from 'react-router-dom'
import Navbar from './Navbar'
function Login() {
  const [data,setData]=useState("") 
 const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [st, setSt] = useState("");
  const navigate = useNavigate();

  function abc() {
    if (name && email && password) {
      setTimeout(()=>navigate("/Home"),1000) // also pass name if needed
      return;
    }
    setSt("Enter Valid Credentials"); // runs only if fields are empty
  }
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

    <div className='loginpage'>
        <div className='login'>
            <h4>Looks Like You're new Here</h4>
            <p>Sign up with you Email address</p>
        </div>
        <div className='logininput'>
            <label htmlFor="">Name</label>
        <input onChange={(e) => setName(e.target.value)} type="text" /><br />
        <label htmlFor="">Email</label>
        <input  onChange={(e) => setEmail(e.target.value)} type="text" /><br />
        <label htmlFor="">Password</label>
        <input onChange={(e) => setPassword(e.target.value)} type="text" />
        <button onClick={abc}>Sign up</button>
      {st && <p className="text-red-500">{st}</p>}
        </div>
        
    </div>
    </div>
  )
}

    
export default Login