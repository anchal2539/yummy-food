import React from 'react'
import { chef_list } from '../assets/assets'

const Chef = () => {
  return (
    <div className='container'>
      <h2>CHEFS</h2>
      <h3>OUR <span>PROFESSIONAL CHEFS</span></h3>
      <div className='row gy-3'>
        {chef_list.map((item, index) => (
          <div className='col-lg-4' key={index}>
            <div className='chef-card'>
              <img src={item.image} alt="chef_image" className='img-fluid chef_img' />
              <h5>{item.name}</h5>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Chef
