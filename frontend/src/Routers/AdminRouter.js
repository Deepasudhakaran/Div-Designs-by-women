import React from 'react'
import Addproduct from '../Components/Admin/AddProduct/Addproduct';
import { Routes, Route} from 'react-router-dom';

const AdminRouter = () => {
    return (
        <div>
            <Routes>
                <Route path='/product' element={<Addproduct />} />
            </Routes>
        </div>
    )
}

export default AdminRouter