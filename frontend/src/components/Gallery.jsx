import React from 'react'
import { gallery_list } from '../assets/assets'


const gallery = () => {
  return (
   <div>
      <h2>GALLERY</h2>
      <h3>CHECK<span>OUR GALLERY</span></h3>
            <div className='row gy-3'>
              {gallery_list.map((item, index) => (
                <div className='col-lg-4' key={index}>
                  <div className='gallery-card'>
                    <img src={item.image} alt="gallery_image" className='img-fluid gallery_img' />
          
                  </div>
                </div>
              ))}
            </div>
          </div>
)
}
export default gallery

