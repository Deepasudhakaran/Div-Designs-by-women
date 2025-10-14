import React from 'react'

import OrderList from '../../Components/Admin/OrderList/OrderList'
import AdminNavbar from '../../Components/Admin/AdminNavbar/AdminNavbar'

const OrderListPage = () => {
  return (
        <div className="admin-grid-container">
      <div  className="admin-navbar-section">
        <AdminNavbar/>
      </div>
      <div className="admin-content-section">
         <OrderList/>
      </div>
    </div>
  )
}

export default OrderListPage