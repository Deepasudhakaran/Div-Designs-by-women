import React from 'react'
import AdminNavbar from '../../Components/Admin/AdminNavbar/AdminNavbar'
import ProductList from '../../Components/Admin/ProductList/ProductList'

const AdmiProductListPage = () => {
  return (
    <div className="admin-grid-container">
      <div  className="admin-navbar-section">
        <AdminNavbar/>
      </div>
      <div className="admin-content-section">
        <ProductList/>
      </div>
    </div>
  )
}

export default AdmiProductListPage