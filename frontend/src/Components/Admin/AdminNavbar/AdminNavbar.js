import React from 'react'
import './AdminNavbar.css';

import { Link } from 'react-router-dom';

const AdminNavbar = () => {
  return (
    <div>
        <div className="admin-navbar">
              <ul className="adminnav-links">
                <li>
                  <Link to={'/'}>DASHBORD</Link>
                </li>
                <li>
                  <Link to={'/admin/userlist'}>USERLIST</Link>
                </li>
                <li>
                  <Link to='/admin/productlist'>PRODUCTLIST</Link>
                </li>
                <li>
                  <Link to='/admin/product'>ADD PRODUCT</Link>
                  </li>
              </ul>
            </div>
    </div>
  )
}

export default AdminNavbar