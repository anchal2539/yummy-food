import React from 'react'
import assets from '../assets/assets'

const about = () => {
  return (
    <div className='container mt-5 about'>
        <h2>About</h2>
        <h3>Learn More<span>About us</span></h3>
        <div className='row gy-3'>
            <div className='col-lg-6'>
            <img src={assets.About_image}alt="About_image"className='img fluid About_img'/>
        </div>
        <div className='col-lg-6'>
            <p>Food App is a user-friendly online food delivery application designed to connect users with a wide variety of restaurants and food outlets in their area. The app allows customers to browse menus, place orders, and have their favorite meals delivered directly to their doorstep.</p>
            <br/>
            <h4>What we offer</h4>
            <ul>
                <li>Pizzas : Oven-fresh and cheesy, every slice is a celebration of flavor.</li>
                <li>Burgers & Sandwiches: Stacked high and juicy, grab a handheld delight made just right.</li>
                <li>Noodles & Pasta: Slurp-worthy and saucy, indulge in global favorites with a twist.</li>
                <li>Salads & Soups: Fresh, light, and nourishing, perfect for a healthy, feel-good meal.</li>
             </ul>
             <br/>
             <h4>Why choose us?</h4>
             <p>Because food should be fun,flavourFul,and fast.we comBin technology with a love for food to bring .
              <br/>
              Thank you for making us a part of your fod journey.happy eating!
</p>
        </div>
        </div>
        </div>
  )
}
export default about
