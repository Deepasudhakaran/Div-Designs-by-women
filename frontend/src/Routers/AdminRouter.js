import React from 'react'
import Addproduct from '../Components/Admin/AddProduct/Addproduct';
import { Routes, Route} from 'react-router-dom';
import Userlist from '../Components/Admin/UserList/Userlist';

const AdminRouter = () => {
    return (
        <div>
            <Routes>
                <Route path='/product' element={<Addproduct />} />
                <Route path='/userlist' element={<Userlist/>} />
            </Routes>
        </div>
    )
}

export default AdminRouter