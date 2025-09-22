import React from 'react'
import Home from '../../../Components/User/Home/Home';
import Navbar from '../../../Components/User/Navbar/Navbar';
import Arrivals from '../../../Components/User/NewArrival/Arrivals';
import Collection from '../../../Components/User/Collection/Collection';
import Footer from '../../../Components/User/Footer/Footer';

const HomePage = () => {
  return (
    <div>
        <Navbar/>
        <Home/>
        <Arrivals/>
        <Collection/>
        <Footer/>
    </div>
  )
}

export default HomePage