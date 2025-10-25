import React, {useState} from 'react'
import Header from '../components/Header'
import About from '../components/about'
import OurMenu from '../components/OurMenu'
import FoodDisplay from '../components/FoodDisplay'
import Chef from '../components/Chef'
import Gallery from '../components/gallery'
import AppDownload from '../components/AppDownload/AppDownload'

const Home = () => {
  const[category,setCategory ]= useState("All");
  return (
    <div>
      <Header/>
      <About/>
      <OurMenu category={category} setCategory={setCategory}/>
      <FoodDisplay category={category}/>
      <Chef/>
      <Gallery/>
      <AppDownload/>
    </div>
  )
}
export default Home
