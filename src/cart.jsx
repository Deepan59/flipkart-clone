import React, { useContext, useState } from "react";
import { CartContext } from "./CartContext";

const Cart = ({ image, name, price, index }) => {
  const { removeFromCart } = useContext(CartContext);
  const [show,setShow]=useState(false)
  const [buy,setBuy]=useState('Buy Now')
 function buynow(){
    setShow(true)
    
    setBuy("OrderPlaced")
 
  }
  return (
    <div> 
    {!show&&<div className="flex justify-between border p-3 items-center">
       <div className="flex gap-3 items-center">
        <img src={image} width="70"/>
        <div>
          <h4>{name}</h4>
          <p>₹{price}</p>
        </div>
      </div>
       <button className='btn2'style={{
    backgroundColor:' rgb(9, 190, 9)',
    padding:' 5px 15px',
    color: 'whitesmoke',
    borderRadius: '5px',
    border: 'none',
    marginLeft: '20px'}} onClick={buynow}>{buy}</button>
      <button onClick={() => removeFromCart(index)} className="px-3 py-1 border">
        Remove
      </button>
    </div>}
    {
      show && 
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
  );
};

export default Cart;
