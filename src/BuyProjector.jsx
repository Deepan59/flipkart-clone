import React, { useState ,useContext} from 'react'
import whitelogo from '../data/assets/whitelogo.png'
import img1 from '../data/assets/bestsellimg1.webp'
import { CartContext } from './CartContext'
import { useNavigate } from 'react-router-dom'
import { createContext,useEffect } from 'react'
import Cart from './cart'
export const dataContext = createContext()


function BuyProjector({cart,setCart}) {
    const [btn,setBtn]=useState("Add to Cart")
    const [buy,setBuy]=useState("Buy Now")
    const [show,setShow]=useState(false)
   const { addToCart } = useContext(CartContext);

  function addtokart(){
    const item = {
      image: img1,
      name: "HD Projector",
      price: 7488
    };

    addToCart(item);
   setTimeout(()=>{setBtn("Added to Cart!")},200) 
  
  }
   function buynow(){
    setShow(true)
    const item = {
      image: img1,
      name: "HD Projector",
      price: 7488
    };
    setBuy("OrderPlaced")
    addToCart(item);
  }
  const navigate = useNavigate()
  return (
     <div>
              
         <div>
              <div className='header buyproduct'>
                <img className="logo" src={whitelogo} alt="img" />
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
                  <button className='buybtn'>Login</button>
                  <button onClick={()=>{navigate('/cart')}} ><i class="bi bi-cart"></i>Cart</button>
                  <button><i class="bi bi-shop-window"></i>Become a seller</button>
                 
                 
                </div>
                 
              </div>
              
            </div>

            
            {!show &&<div className='buypage'>
                <div className='buyimg' >
                    <img src={img1}alt="" />
                    <button onClick={addtokart} className='btn1'>{btn}</button>
                    <button className='btn2' onClick={buynow}>{buy}</button>
                    
                </div>
                
                <div className='content'>
                    <h6>Egate Atom 2X (200 lm / 1 Speaker / Wireless / Remote Controller) Android 13 | 200 ISO Lumens, 720p Native with 1080p & 4K Support | Manual Focus + Automatic Keystone with Netflix, Prime etc | WiFi 6 & BT, Screen Mirroring | 1GB RAM-8GB ROM Smart Projector  (White)</h6>
                    <div className='one'><p className='pp'>4<i className=' i bi bi-star'></i></p><p>6,854 Ratings & 1,505 Reviews</p></div>
                    <p style={{color:'rgb(6, 202, 6)', fontWeight:'bold' , marginTop:'8px'}}>Special price</p>
                    <div style={{display:'flex',marginTop:'5px', columnGap:'10px',height:'30px',alignItems:'center'}}><h3>₹6865</h3><p style={{textDecoration:'line-through'}}>₹9990</p><p style={{color:'green'}}>45% off</p></div>
                    <p>+ ₹46 Protect Promise Fee Learn more</p>
                    <p>Secure delivery by 3 Jan, Saturday</p>
                    <p style={{marginTop:'15px',fontWeight:'500'}}>Available Offers</p>
                    <p style={{marginTop:'10px'}}><i class="bi bi-bookmark-star-fill"></i>Bank Offer5% cashback on Axis Bank Flipkart Debit Card up to ₹750</p>
                    <p><i class="bi bi-bookmark-star-fill"></i>Bank Offer5% cashback on Flipkart SBI Credit Card upto ₹4,000 per calendar quarter</p>
                    <p><i class="bi bi-bookmark-star-fill"></i>Bank OfferFlat ₹50 off on Flipkart Bajaj Finserv Insta EMI Card. Min Booking Amount: ₹2,500</p>
                    <p><i class="bi bi-bookmark-star-fill"></i>Special PriceGet extra 31% off</p>
                    <h6>Product Description</h6>
                    <p>Auto Keystone Projector</p>
                    <p>The EGate i9 Smart Projector offers a 180°.screen with 420fc brightness, perfect for home theaters or outdoor movie nights. It features 2.4GHz + 5GHz dual-band WiFi 6, Bluetooth 5.0, Auto Keystone Correction, and Android 9 for seamless connectivity, ensuring smooth streaming of content and perfect picture alignment.</p>
                
                </div>
              
            </div>}
             {show && 
                      <div style={{display:'flex',justifyContent:'center',alignItems:'center',height:'100vh'}} >
                      <div style={{borderRadius:'5px', backgroundColor:'rgb(51, 143, 248)',width:'300px',height:'180px'
                      ,display:'flex', flexDirection:'column',gap:'10px',justifyContent:'center'
                      ,alignItems:'center'}}>
                         <p style={{backgroundColor:'green',borderRadius:'50%',color:'white',fontSize:'29px',height:'35px',width:'35px',marginTop:'10px'}}><i class="bi bi-check-lg"></i></p>
                         <p style={{color:'white',fontSize:'27px'}}>Order Placed</p>
                         <button style={{color:'white',fontSize:'15px',backgroundColor:'red',padding:'5px 10px',border:'none', borderRadius:'6px'}}onClick={()=>setShow(false)}>Close</button>
                      </div>
                      </div>
                    }
             
    </div>
  )
}

export default BuyProjector