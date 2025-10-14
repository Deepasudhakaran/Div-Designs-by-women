import React from 'react'
import AdminNavbar from '../../Components/Admin/AdminNavbar/AdminNavbar'
import Userlist from '../../Components/Admin/UserList/Userlist'

const CustomerListPage = () => {
  return (
    <div className="admin-grid-container">
      <div className="admin-navbar-section">
        <AdminNavbar />
      </div>
      <div className="admin-content-section">
        <Userlist />
      </div>
    </div>

  )
}

export default CustomerListPage