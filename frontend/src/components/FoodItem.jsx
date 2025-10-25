import React, {useContext} from'react'
import assets from '../assets/assets'
import{StoreContext}from'../Context/StoreContext';

const FoodItem=({id,name,image,price,description})=>{
  const{cartItems,addToCart,removeFromCart,url}=useContext(StoreContext)

  return (

    <div>
        <div className="food-item">
          <div className='food-item-img-cart'>
            <img src={url+"/images/"+image} className="card-img-top"alt="..."/>
            {
                !cartItems[id]?<img src={assets.add_icon_white}alt='' className='add-white'onClick={()=>addToCart(id)}/>:
                <div className='cart-counter'>
                  <img src={assets.remove_icon_red}alt="" className="remove-red"onClick={()=>removeFromCart(id)}/>
                  <p>{cartItems[id]}</p>
                  <img src={assets.add_icon_green}alt=""className="add-green"onClick={()=>addToCart(id)}/>
                  </div>
                }
                 </div>
            <div className='food-item-info'>
              <div className="food-item-name-rating">
                <p>{name}</p>
                <img src={assets.rating_starts} alt=""/>
                <div>
                <p className="card-text">{description}</p>
                <p className="food-item-price">${price}</p>
                </div>
                </div>
              
                </div>
          </div>
      </div>
  )
}
export default FoodItem


