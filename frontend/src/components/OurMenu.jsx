import React from 'react' 
import{ menu_list }from'../assets/assets'

const OurMenu = ({category,setCategory})=>{
return (
    <div className='container our-menu mt-5' id='explore-menu'>
        <h2 id="menu">our menu</h2>
        <h3>check our<span>yummy menu</span></h3>
        <div className='menu-list'>
            {
                menu_list.map((item,index)=>{
                    return(
                        <div className='menu-list-item' key={index} onClick={()=>setCategory(item.menu_name)}>
                            < img src={item.menu_image}alt=""className='img-fluid menu-imgs'/>
                            <p>{item.menu_name}</p>
                            </div>
                    )
                })
            }
    </div>
    <button onClick={()=>setCategory("All")}className='btn btn-danger my-3'>Food List</button>
    </div>
  )
}
export default OurMenu
