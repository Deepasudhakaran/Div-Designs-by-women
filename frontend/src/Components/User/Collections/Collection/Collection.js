import React from 'react'
import './Collection.css'
import { useNavigate } from 'react-router-dom'
const Collection = () => {

  const navigate = useNavigate();
  const handlesareeclick = () => {
    navigate('/saree')
  }
    const handleCardClick = (path) => {
    navigate(path);
  };
  return (
    <div>
      <h1 className='collection-head'>Collections</h1>
      <section class="collection-section">

        <div class="collection-card"  onClick={() => handleCardClick('/bestseller')}>
          <img src="https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/2024/OCTOBER/21/6yluxQL3_d01b23632c1c409ba30c65d6ecb9ca15.jpg" alt="Anika" />
          <h2>Best Sellers</h2>
        </div>

          <div class="collection-card"  onClick={() => handleCardClick('/')}>
          <img src="https://khamajindia.com/cdn/shop/files/rooprisa06_3.jpg?v=1751403858&width=1946" alt="Carmine" />
          <h2>New Launches</h2>
        </div>

        <div class="collection-card" onClick={() => handleCardClick('/co-order')}>
          <img src="https://khamajindia.com/cdn/shop/files/rooprisa06_3.jpg?v=1751403858&width=1946" alt="Carmine" />
          <h2>Co-ord Sets</h2>
        </div>

        <div class="collection-card" onClick={() => handleCardClick('/frock')}>
          <img src="https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/2024/SEPTEMBER/24/m49Z9zY8_fbc09ac679e748d9b5bc5f37770eaa94.jpg" alt="Cherry" />
          <h2>frock</h2>
        </div>

        <div class="collection-card"  onClick={() => handleCardClick('/kaftan')}>
          <img src="https://gillori.com/cdn/shop/files/GilloriStripedKurtawithPalazzo.jpg?v=1744539702&width=1080" alt="Mia" />
          <h2>kaftan</h2>
        </div>

        <div class="collection-card"  onClick={() => handleCardClick('/maternity')}>
          <img src="https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/2024/OCTOBER/21/6yluxQL3_d01b23632c1c409ba30c65d6ecb9ca15.jpg" alt="Anika" />
          <h2>Maternity Wear</h2>
        </div>

        <div class="collection-card"  onClick={() => handleCardClick('/')}>
          <img src="https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/2024/SEPTEMBER/24/m49Z9zY8_fbc09ac679e748d9b5bc5f37770eaa94.jpg" alt="Cherry" />
          <h2>Onam Dresses</h2>
        </div>

        <div onClick={() => handlesareeclick()}>
          <div class="collection-card">
            <img src="https://gillori.com/cdn/shop/files/GilloriStripedKurtawithPalazzo.jpg?v=1744539702&width=1080" alt="Mia" />
            <h2>Saree</h2>
          </div>
        </div>

      </section>
    </div>
  )
}

export default Collection