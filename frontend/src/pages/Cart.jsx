import React,{useContext}from 'react'
import{StoreContext}from'../Context/StoreContext'
import{MdDelete}from "react-icons/md"
import { LuIndianRupee } from 'react-icons/lu'
import { useNavigate } from 'react-router-dom'

const Cart = () => {
  const{cartItems,food_list,removeFromCart,getTotalCartAmount,url}= useContext(StoreContext)
  const navigate= useNavigate()
  return (
    <div className='container mt-5 cart'>
      <div>
        <table className='table table-dark table-striped table-hover'>
          <thead>
            <tr>
              <th>Items</th>
              <th>Title</th>
              <th>Price</th>
              <th>QUantity</th>
              <th>Total</th>
              <th>Remove</th>
            </tr>
            </thead>
            <tbody>
              {
                food_list.map((item,index)=>{
                  if(cartItems[item._id]>0){
                    return(
                      <tr key={index}>
                      <td>
                      <img src={url+"/images/"+item.image}alt="" className="food"/>
                      </td>
                      <td>{item.name}</td>
                      <td>{item.price}</td>
                      <td>{cartItems[item._id]}</td>
                      <td>{(item.price)*(cartItems[item._id])}</td>
                      <td><MdDelete className='delete-icon'onClick={()=>removeFromCart(item._id)}/></td>
                      </tr>
                    )
                  }
                })
              }
              </tbody>
              </table>
              </div>
              <div className='container'>
                <p className='text-success fw-bold'>Amount:<LuIndianRupee/>{getTotalCartAmount()}</p>
                <div className='mt-3'>
              <button onClick={()=>navigate('Order')}className='btn btn-danger'>proceed To Checkout</button>
                </div>
              </div>
              </div>
             
  )
}
export default Cart
