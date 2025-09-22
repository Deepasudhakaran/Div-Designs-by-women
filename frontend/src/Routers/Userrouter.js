import React from 'react'
import { Routes, Route } from "react-router-dom";

import Saree from '../Components/User/Saree/Saree';
import CollectionPage from '../Pages/UserPage/CollectionPage';
import HomePage from '../Pages/UserPage/HomePage/HomePage';
import Navbar from '../Components/User/Navbar/Navbar';
import Register from '../Components/User/Register/Register'
import Login from '../Components/User/Login/Login'
import ProductDetails from '../Components/User/ProductDetails/ProductDetails';
import PrivacypolicyPage from '../Pages/UserPage/PrivacypolicyPage';
import RefundpolicyPage from '../Pages/UserPage/RefundpolicyPage';
import ShippingPolicyPage from '../Pages/UserPage/ShippingPolicyPage';
import TermsOfService from '../Pages/UserPage/TermsOfService';



const Userrouter = () => {
  return (
    <div>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path='/' element={<HomePage />} />
        <Route path='/Collections' element={<CollectionPage />} />
        <Route path='/saree' element={<Saree />} />
        <Route path='/productdetails' element={<ProductDetails />} />
        <Route path='/Privacy-policy' element={<PrivacypolicyPage />} />
        <Route path='/refund-policy' element={<RefundpolicyPage />} />
        <Route path='/shipping-policy' element={<ShippingPolicyPage />} />
        <Route path='/terms-service' element={<TermsOfService />} />
      </Routes>
    </div>
  )
}

export default Userrouter