import React, { useContext, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { StoreContext } from '../Context/StoreContext';
import { assets } from '/src/assets/assets.jsx';


const Navbar = ({ setShowLogin }) => {
  const navigate = useNavigate();
  const {token, setToken } = useContext(StoreContext);
  const [menu,setMenu] = useState("Home");

  const logout = ()=>{
    localStorage.removeItem("token");
    setToken("");
    navigate("/")
  }

  
  const handleLogout = () => {
    setToken(null);
  };

  return (
    <div className='navbar'>
       <NavLink className="navbar-brand logo" to="/">Yummy</NavLink>
       <ul className="navbar-menu">
        <Link to='/'onClick={()=>setMenu("Home")} className={menu==="Home"?"active":""}>Home</Link>
        <a href='#explore-menu'onClick={()=>setMenu("Menu")} className={menu==="Menu"?"active":""}>Menu</a>
        <a href='#app-download' onClick={()=>setMenu("Mobile-app")} className={menu==="Mobile-app"?"active":""}>Mobile-app</a>
        <a href='#footer'onClick={()=>setMenu("Contact us")} className={menu==="Contact us"?"active":""}>Contact us</a>
      </ul>
       <div className="navbar-right">
              <img src={assets.search_icon}alt=""/>
              <div className="navbar-search-icon">
                <Link to='/Cart'><img src={assets.basket_icon} alt=""/></Link>
                <div className="dot"></div>    
                </div>   

          {!token ?<button onClick={() => setShowLogin(true)}>sign in</button>
            :<div className='navbar-profile'>
                <img src={assets.profile_icon} alt="" />
                <ul className="nav-profile-dropdown">
                   <li onClick={()=>navigate('/myOrder')} ><img src={assets.bag_icon} alt="" /><p>Orders</p></li>
                  <hr />
                  <li onClick={handleLogout} style={{ cursor: 'pointer' }}></li>
                  <li onClick={logout}><img src={assets.logout_icon} alt="" /><p>Logout</p></li>
                </ul>
              </div>

          }
          </div>
          </div>
  );
};

export default Navbar;