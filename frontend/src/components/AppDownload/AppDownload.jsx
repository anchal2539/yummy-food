import React from 'react'
import './AppDownload.css'
import assets from '../../assets/assets.jsx'

const AppDownload = () => {
  return (
    <div className='app-download' id='app-download'>
      <p><h4>For Better Experience Download <br />Yummy App</h4></p>
      <div className="app-download-platforms">
        <img src={assets.play_store} alt=""/>
        <img src={assets.app_store} alt=""/>
      </div>
    </div>
  )
}

export default AppDownload



