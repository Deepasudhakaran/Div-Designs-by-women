import React from 'react';
import './Navbar.css'
import { FaSearch, FaHeart, FaShoppingCart } from 'react-icons/fa';

import logo from '../../../pictures/logo2.jpg'
import { Link } from 'react-router-dom';

const Navbar = () => {
  // const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // const toggleSidebar = () => {
  //   setIsSidebarOpen(!isSidebarOpen);
  // };

  return (
    <div className="navbar">
      <img src={logo} alt="Fashion Store Logo" className="logo" />
      <ul className="nav-links">
        <li>
          <Link to={'/'}>HOME</Link>
        </li>
        <li>
          <Link to={'/about'}>ABOUT</Link>
        </li>
        <li>
          <Link to='/collections'>SHOP</Link>
        </li>
        <li>
          <Link>PROFILE</Link>
          </li>
      </ul>

      <div className="nav-icons">
        <FaSearch className="icon" title="Search" />
        <FaHeart className="icon" title="Wishlist" />
        <FaShoppingCart className="icon" title="Order Bucket" />
      </div>
    </div>
  )
}

export default Navbar