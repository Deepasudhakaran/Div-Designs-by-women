import React from 'react'
import Navbar from '../../Components/User/Navbar/Navbar'
import NewLaunches from '../../Components/User/Launches/NewLaunches/NewLaunches'
import Footer from '../../Components/User/Footer/Footer'

const NewLaunchesPage = () => {
  return (
    <div>
        <Navbar/>
        <NewLaunches/>
        <Footer/>
    </div>
  )
}

export default NewLaunchesPage