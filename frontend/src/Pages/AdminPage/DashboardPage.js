import React from 'react'
import Dashboard from '../../Components/Admin/Dashboard/Dashboard'
import AdminNavbar from '../../Components/Admin/AdminNavbar/AdminNavbar'

const DashboardPage = () => {
  return (
    <div className="admin-grid-container">
        <div className="admin-navbar-section">
            <AdminNavbar/>
        </div>
        <div className="admin-content-section">
       <Dashboard/>
        </div>

    </div>
  )
}

export default DashboardPage