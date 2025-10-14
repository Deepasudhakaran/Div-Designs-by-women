import React from 'react'
import './AdminNavbar.css';

import { Link } from 'react-router-dom';
import { Home, Users, Package, PlusSquare, ShoppingCart } from 'lucide-react'; // optional icons


const AdminNavbar = () => {
  return (
    <div>
      {/* <div className="admin-navbar">
        <ul className="adminnav-links">
          <li>
            <Link to={'/admin/dashboard'}>DASHBORD</Link>
          </li>
          <li>
            <Link to={'/admin/userlist'}>USERLIST</Link>
          </li>
          <li>
            <Link to='/admin/productlist'>PRODUCTLIST</Link>
          </li>
          <li>
            <Link to='/admin/addproduct'>ADD PRODUCT</Link>
          </li>
          <li>
            <Link to='/admin/orderlist'>ORDERLIST</Link>
          </li>
        </ul>
      </div> */}

      <div className="admin-sidebar">
      <h2 className="admin-logo">Admin Panel</h2>
      <ul className="admin-sidebar-links">
        <li>
          <Link to="/admin/dashboard">
            <Home className="icon" />
            <span>Dashboard</span>
          </Link>
        </li>
        <li>
          <Link to="/admin/userlist">
            <Users className="icon" />
            <span>Customers</span>
          </Link>
        </li>
        <li>
          <Link to="/admin/productlist">
            <Package className="icon" />
            <span>Products</span>
          </Link>
        </li>
        <li>
          <Link to="/admin/addproduct">
            <PlusSquare className="icon" />
            <span>AddProduct</span>
          </Link>
        </li>
        <li>
          <Link to="/admin/orderlist">
            <ShoppingCart className="icon" />
            <span>Order List</span>
          </Link>
        </li>
      </ul>
    </div>
    </div>
  )
}

export default AdminNavbar