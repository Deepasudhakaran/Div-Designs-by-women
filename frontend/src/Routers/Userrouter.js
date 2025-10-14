import React from 'react'
import { Routes, Route } from "react-router-dom";


import CollectionPage from '../Pages/UserPage/CollectionPage';
import HomePage from '../Pages/UserPage/HomePage/HomePage';
import Register from '../Components/User/Register/Register'
import Login from '../Components/User/Login/Login'
import ProductDetails from '../Components/User/ProductDetails/ProductDetails';
import PrivacypolicyPage from '../Pages/UserPage/PrivacypolicyPage';
import RefundpolicyPage from '../Pages/UserPage/RefundpolicyPage';
import ShippingPolicyPage from '../Pages/UserPage/ShippingPolicyPage';
import TermsOfService from '../Pages/UserPage/TermsOfService';
import AboutPage from '../Pages/UserPage/AboutPage';
import BestsellerPage from '../Pages/UserPage/BestsellerPage';
import MaternityPage from '../Pages/UserPage/MaternityPage';
import CoorderPage from '../Pages/UserPage/CoorderPage';
import SareePage from '../Pages/UserPage/SareePage';
import FrockPage from '../Pages/UserPage/FrockPage';
import KaftanPage from '../Pages/UserPage/KaftanPage';
import NewLaunchesPage from '../Pages/UserPage/NewLaunchesPage';
import ProductDeatilsPage from '../Pages/UserPage/ProductDeatilsPage';



const Userrouter = () => {
  return (
    <div>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path='/' element={<HomePage />} />
        <Route path='/Collections' element={<CollectionPage />} />
        <Route path='/products/:id' element={<ProductDeatilsPage />} />
        <Route path='/Privacy-policy' element={<PrivacypolicyPage />} />
        <Route path='/refund-policy' element={<RefundpolicyPage />} />
        <Route path='/shipping-policy' element={<ShippingPolicyPage />} />
        <Route path='/terms-service' element={<TermsOfService />} />
        <Route path='/about' element={<AboutPage />} />

         <Route path='/saree' element={<SareePage />} />
        <Route path='/bestseller' element={<BestsellerPage />} />
        <Route path='/co-order' element={<CoorderPage />} />
        <Route path='/maternity' element={<MaternityPage />} />
        <Route path='/frock' element={<FrockPage />} />
        <Route path='/kaftan' element={<KaftanPage />} />
        <Route path='/newlaunches' element={<NewLaunchesPage />} />

      </Routes>
    </div>
  )
}

export default Userrouter