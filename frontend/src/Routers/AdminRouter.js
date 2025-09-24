import React from 'react'
import Addproduct from '../Components/Admin/AddProduct/Addproduct';
import { Routes, Route} from 'react-router-dom';
import AdminNavbar from '../Components/Admin/AdminNavbar/AdminNavbar';
import CustomerListPage from '../Pages/AdminPage/CustomerListPage';
import ProductList from '../Components/Admin/ProductList/ProductList';
import AdmiProductListPage from '../Pages/AdminPage/AdmiProductListPage';
// import adminProductdetails from '../Components/Admin/Product details/adminProductdetails';
const AdminRouter = () => {
    return (
        <div>
            <Routes>
                <Route path='/product' element={<Addproduct />} />
                <Route path='/userlist' element={<CustomerListPage/>} />
                <Route path='/adminNavbar' element={<AdminNavbar/>} />
                <Route path='/productdelist'  element={<AdmiProductListPage/>}/>
    
            </Routes>
        </div>
    )
}

export default AdminRouter