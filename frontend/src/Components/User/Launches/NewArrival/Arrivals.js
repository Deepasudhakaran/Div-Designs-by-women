import React from 'react'
import './Arrivals.css'
import { useNavigate } from 'react-router-dom'
const Arrivals = () => {
  const navigate = useNavigate();
  const handlearrivalclick = () => {
    navigate('/newlaunches')
  }
  return (
    <div>
      <h1 className='product-heading'>New Arrivals</h1>
      <section class="product-section">
        <div class="product-card">
          <img src="https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/2024/OCTOBER/21/6yluxQL3_d01b23632c1c409ba30c65d6ecb9ca15.jpg" alt="Anika" />
          <h3>Anika – Threads of Grace</h3>
          <p class="price">From Rs. 2,499.00</p>
        </div>

        <div class="product-card">
          <img src="https://khamajindia.com/cdn/shop/files/rooprisa06_3.jpg?v=1751403858&width=1946" alt="Carmine" />
          <h3>Carmine</h3>
          <p class="price">From Rs. 1,399.00</p>
        </div>

        <div class="product-card">
          <img src="https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/2024/SEPTEMBER/24/m49Z9zY8_fbc09ac679e748d9b5bc5f37770eaa94.jpg" alt="Cherry" />
          <h3>Cherry</h3>
          <p class="price">From Rs. 999.00</p>
        </div>

        <div class="product-card">
          <img src="https://gillori.com/cdn/shop/files/GilloriStripedKurtawithPalazzo.jpg?v=1744539702&width=1080" alt="Mia" />
          <h3>Mia</h3>
          <p class="price">From Rs. 1,249.00</p>
        </div>
      </section>
      <button className='arrival-button' onClick={handlearrivalclick}>View all</button>
    </div>
  )
}

export default Arrivals