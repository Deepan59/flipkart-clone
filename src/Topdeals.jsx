import React from 'react'
import flipkartimg1 from '../data/assets/flipkartimg.webp'
import flipkartimg2 from '../data/assets/flipkartimg2.webp'
import flipkartimg3 from '../data/assets/flipkartimg3.webp'
import flipkartimg4 from '../data/assets/flipkartimg4.webp'
import flipkartimg5 from '../data/assets/flipkartimg5.webp'
import flipkartimg6 from '../data/assets/flipkartimg6.webp'
import flipkartimg7 from '../data/assets/flipkartimg7.webp'
import flipkartimg8 from '../data/assets/flipkartimg8.webp'
import flipkartimg9 from '../data/assets/flipkartimg9.webp'
import flipkartimg10 from '../data/assets/flipkartimg10.webp'
import flipkartimg11 from '../data/assets/flipkartimg11.webp'
import flipkartimg12 from '../data/assets/flipkartimg12.webp'
import pr1 from '../data/assets/pr1.webp'
import pr2 from '../data/assets/pr2.webp'
import pr3 from '../data/assets/pr3.webp'
import pr4 from '../data/assets/pr4.webp'
import pr5 from '../data/assets/pr5.webp'
import pr6 from '../data/assets/pr6.webp'

function Topdeals() {
    return (
        <div>
            <div className='box4'>
                <div className='box3'>
                    <h5>Best Gadget and Applications</h5>
                    <div className='procard'>
                        <div className='innerprocard'>
                            <img src={flipkartimg1} alt="" />
                            <p>Wrist Watches</p>
                            <h6>Min .90% Off</h6>
                        </div>
                        <div className='innerprocard'>
                            <img src={flipkartimg2} alt="" />
                            <p>Neckbands</p>
                            <h6>Min .50% Off</h6>
                        </div>
                        <div className='innerprocard'>
                            <img src={flipkartimg3} alt="" />
                            <p>Speakers</p>
                            <h6>Min .80% Off</h6>
                        </div>
                        <div className='innerprocard'>
                            <img src={flipkartimg4} alt="" />
                            <p>Smart Watches</p>
                            <h6>Min .90% Off</h6>
                        </div>
                    </div>
                </div>
                <div className='box3'>
                    <h5>Winter Essentials For You</h5>
                    <div className='procard'>
                        <div className='innerprocard'>
                            <img src={flipkartimg5} alt="" />
                            <p>Men Caps</p>
                            <h6>Min .50% Off</h6>
                        </div>
                        <div className='innerprocard'>
                            <img src={flipkartimg6} alt="" />
                            <p>Men's Jackets</p>
                            <h6>Min .90% Off</h6>
                        </div>
                        <div className='innerprocard'>
                            <img src={flipkartimg7} alt="" />
                            <p>Men's shocks</p>
                            <h6>Min .70% Off</h6>
                        </div>
                        <div className='innerprocard'>
                            <img src={flipkartimg8} alt="" />
                            <p>Customize shelfs</p>
                            <h6>Min .30% Off</h6>
                        </div>
                    </div>
                </div>
                <div className='box3'>
                    <h5>Best Deals on Furniture</h5>
                    <div className='procard'>
                        <div className='innerprocard'>
                            <img src={flipkartimg9} alt="" />
                            <p>Home temple</p>
                            <h6>Min .60% Off</h6>
                        </div>
                        <div className='innerprocard'>
                            <img src={flipkartimg10} alt="" />
                            <p>Shoe rack</p>
                            <h6>Min .40% Off</h6>
                        </div>
                        <div className='innerprocard'>
                            <img src={flipkartimg11} alt="" />
                            <p>Blanket</p>
                            <h6>Min .90% Off</h6>
                        </div>
                        <div className='innerprocard'>
                            <img src={flipkartimg12} alt="" />
                            <p>Customize Shelfs</p>
                            <h6>Min .30% Off</h6>
                        </div>
                    </div>
                </div>
            </div>

            <div>
                <h4 className='heading'>Furniture Deals</h4>
                <div className='holecard'>

                    <div className='Bestsells'>

                        <div className='cards'>
                            <img src={pr1} className='camera' alt="" />
                            <p className='descn1'>Matresses</p>
                            <h6>From ₹2990</h6>
                        </div>
                        <div className='cards'>
                            <img src={pr2} className='speaker' alt="" />
                            <p className='descn'>Sofa & Sectional</p>
                            <h6>From ₹7999</h6>
                        </div>
                        <div className='cards'>
                            <img src={pr3} alt="" />
                            <p>Office Study Chairs</p>
                            <h6>From ₹1890</h6>
                        </div>
                        <div className='cards'>
                            <img src={pr4} alt="" />
                            <p>Beds</p>
                            <h6>From ₹1790</h6>
                        </div>
                        <div className='cards'>
                            <img src={pr5} alt="" />
                            <p>TV units</p>
                            <h6>From ₹1249</h6>
                        </div>
                        <div className='cards'>
                        <img src={pr6}  alt="" />
                        <p>Sofa Beds</p>
                        <h6>From ₹6099</h6>
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>
    )
}

export default Topdeals