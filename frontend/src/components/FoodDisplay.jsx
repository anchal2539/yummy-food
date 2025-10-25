import React from 'react'
import {useContext}from'react'
import{StoreContext}from '../Context/StoreContext'
import FoodItem from './FoodItem'

const  FoodDisplay=({category})=>{
const{food_list}=useContext(StoreContext)
return(
  <div className='container'>
    <h2>Top dishes<span>near you</span></h2>
    <div className='row g-2'>
      {
        food_list.map((item,index)=>{
          {console.log(category,item.category);}
          if(category==='All'|| category.toLowerCase()===item.category.toLowerCase()){

          return(
            <div className='col-lg-3' key={index}>
              <FoodItem key={index} id={item._id} name={item.name} image={item.image}  price={item.price} description={item.description}  />
              </div>
          )
        }
        })
      }
  </div>
  </div>
)
}
export default FoodDisplay


