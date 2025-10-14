import React from 'react'
import Home from '../../../Components/User/Home/Home';
import Navbar from '../../../Components/User/Navbar/Navbar';
import Arrivals from '../../../Components/User/Launches/NewArrival/Arrivals';
import Footer from '../../../Components/User/Footer/Footer';
import HomeCollection from '../../../Components/User/Collections/HomeCollection/HomeCollection';

const HomePage = () => {
  return (
    <div>
        <Navbar/>
        <Home/>
        <Arrivals/>
        <HomeCollection/>
        <Footer/>
    </div>
  )
}

export default HomePage