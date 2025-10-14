import React from 'react'

import { Routes, Route, Router } from 'react-router-dom';
import AdminNavbar from '../Components/Admin/AdminNavbar/AdminNavbar';
import CustomerListPage from '../Pages/AdminPage/CustomerListPage';
import AdmiProductListPage from '../Pages/AdminPage/AdmiProductListPage';
import AddiProductPage from '../Pages/AdminPage/AddiProductPage';
import AdminRegister from '../Components/Admin/AdminRegister/AdminRegister';
import OrderListPage from '../Pages/AdminPage/OrderListPage';
import DashboardPage from '../Pages/AdminPage/DashboardPage';
import AdminsideProductdetails from '../Components/Admin/Product details/AdminsideProductdetails';


const AdminRouter = () => {
    return (
        <div>
            <Routes>
                <Route path='/addproduct' element={<AddiProductPage />} />
                <Route path='/userlist' element={<CustomerListPage />} />
                <Route path='/orderlist' element={<OrderListPage />} />
                <Route path='/adminNavbar' element={<AdminNavbar />} />
                <Route path='/productlist' element={<AdmiProductListPage />} />
                <Route path='/adminlogin' element={<AdminRegister />} />
                <Route path='/dashboard' element={<DashboardPage />} />
                <Route path='/productDetails/:id' element={<AdminsideProductdetails />} />
            </Routes>
        </div>
    )
}

export default AdminRouter