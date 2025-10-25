import React from 'react'
import{NavLink}from'react-router-dom'
import assets from '../assets/assets'
import { HashLink } from 'react-router-hash-link'

const Header = () => {
  return (
    <div className=' header container-fluid '>
    <div className='row gy-5'>
            <div className='col-lg-6'>
                <h1>Enjoy Your Healthy<br/>Delicious Food</h1>
                <p>Making nutritious choices also supports your overall well-being. Enjoying healthy, delicious food gives you more energy, boosts your mood, and helps you maintain a healthy weight. It’s not just about eating to live, but truly savoring every bite and celebrating the goodness that wholesome food brings to your life.</p>
                <HashLink to="#menu"className="btn btn-danger">order Now</HashLink>
            </div>
            <div className='col-lg-6'>
                <img src={assets.header_image} alt="header_image" className='img-fluid header_image'/>
            </div>
    </div>
    </div>
  )
}
export default Header
