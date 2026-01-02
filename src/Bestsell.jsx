
import img1 from '../data/assets/bestsellimg1.webp'
import img2 from '../data/assets/bestsellimg2.webp'
import img3 from '../data/assets/bestsellimg3.webp'
import img4 from '../data/assets/bestsellimg4.webp'
import img5 from '../data/assets/bestsellimg5.webp'
import img6 from '../data/assets/bestsellimg6.webp'
import { useNavigate } from 'react-router-dom'

function Bestsell() {
    const navigate = useNavigate()
  
    
    
    return (
       <div>
         <h4 className='heading'>Top Deals</h4>
        <div className='holecard'>
            
            <div className='Bestsells'>
                <div className='cards' onClick={()=>navigate('/projector')}>
                    <img src={img1} className='camera' alt="" />
                    <p className='descn1'>Projector</p>
                    <h6>From ₹6990</h6>
                </div>
                <div  className='cards' onClick={()=>navigate('/speaker')} >
                    <img src={img2} className='speaker' alt="" />
                    <p className='descn'>Speaker</p>
                    <h6>From ₹499</h6>
                </div>
                <div  className='cards' onClick={()=>navigate('/Monitor')}>
                    <img src={img3} alt="" />
                    <p>Monitors</p>
                    <h6>From ₹6599</h6>
                </div>
                <div  className='cards' onClick={()=>navigate('/Monitor2')}>
                    <img src={img4} alt="" />
                    <p>Monitors</p>
                    <h6>From ₹8279</h6>
                </div>
                <div  className='cards' onClick={()=>navigate('/Mirrorless')}>
                    <img src={img5} alt="" />
                    <p>Mirrorless Camera</p>
                    <h6>From ₹25000</h6>
                </div>
            </div>
            
                <div  className='cards'>
                    <img src={img6} className='men' alt="" />
            </div>
              
        </div>
        </div>
    )
}

export default Bestsell