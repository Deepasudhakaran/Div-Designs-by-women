import React from 'react'
import AdminNavbar from '../../Components/Admin/AdminNavbar/AdminNavbar'
import Addproduct from '../../Components/Admin/AddProduct/Addproduct'
import './Admin.css'

const AddiProductPage = () => {
  return (
    <div className="admin-grid-container">
        <div className="admin-navbar-section">
          <AdminNavbar />
        </div>
        <div className="admin-content-section">
          <Addproduct />
        </div>
    </div>
  )
}

export default AddiProductPage