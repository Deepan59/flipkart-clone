import React from 'react'
import img1 from '../data/assets/img1.webp'
import img2 from '../data/assets/img2.webp'
import img3 from '../data/assets/img3.webp'
import img4 from '../data/assets/img4.webp'
import img5 from '../data/assets/img5.webp'
import img6 from '../data/assets/img6.webp'
import img7 from '../data/assets/img7.webp'
import img8 from '../data/assets/img8.webp'
function products() {
    return (

        <div>
            <div className='products'>
                <div className='product'>
                    <img src={img1} alt="" />
                    <p>minutes</p>
                </div>
                <div className='product'>
                    <img src={img2} alt="" />
                    <p>Mobiles and Tablets</p>
                </div>
                <div className='product'>
                    <img src={img3} alt="" />
                    <p>Tv and Appliances</p>
                </div>
                <div className='product'>
                    <img src={img4} alt="" />
                    <p>Flight Bookings</p>
                </div>
                <div className='product'>
                    <img src={img5} alt="" />
                    <p>Grocery</p>
                </div>
                <div className='product'>
                    <img src={img6} alt="" />
                    <p>Pefumes</p>
                </div>
                <div className='product'>
                    <img src={img7} alt="" />
                    <p>Shoes</p>
                </div>
                <div className='product'>
                    <img src={img8} alt="" />
                    <p>Mobile App</p>
                </div>
            </div>
            
        </div>

    )
}

export default products