import React from 'react'
import './Footer.css'
import { FaInstagram, FaYoutube, FaFacebook } from "react-icons/fa";

const Footer = () => {
    return (
        <div>
            <div className='subscribe'>
                <h1> Subscribe to our emails</h1>
                <p>be the First to Know about new collections and exclusive offers.</p>
                <input type='text' placeholder='Email' />
                <button className='subscribe-button'>Subscribe</button>
            </div>

            <footer className='footer'>
                <div>
                    <div className='container'>
                        <div className='footer-address'>
                            <h2>Our Address</h2>
                            <p>Div Designs By Deepu</p>
                            <p>Phone : +91 9876543210</p>
                        </div>
                        <div className='footer-section links'>
                            <h2>Quick links</h2>
                            <ul>
                                <li>➜<a href='Privacy-policy'> Privacy Policy</a></li>
                                <li>➜<a href='refund-policy'> Refund Policy</a></li>
                                <li>➜ <a href='shipping-policy'> Shipping Policy</a></li>
                                <li>➜ <a href='navbar'> Search</a></li>
                                <li>➜ <a href='terms-service'> Terms of Service</a></li>
                                <li>➜ <a href=''> Contact Information</a></li>
                            </ul>
                        </div>
                        <div>
                            <h2>Customer Care</h2>
                            <ul>
                                <li>MON - SAT from 9 AM - 6 PM</li>
                                <li>+91 9876543210</li>
                                <li>divdesignsbydeepu@gmail.com</li>
                            </ul>
                            <div className="social-icons">
                                <a href="https://instagram.com" target="_blank" rel="noreferrer">
                                    <FaInstagram />
                                </a>
                                <a href="https://youtube.com" target="_blank" rel="noreferrer">
                                    <FaYoutube />
                                </a>
                                <a href="https://facebook.com" target="_blank" rel="noreferrer">
                                    <FaFacebook />
                                </a>
                            </div>
                        </div>
                    </div>
                    <hr />
                    <div className='last-child'>
                        <p>2025, Designed and Developed by Div Designs by Deepu. All Rights Reserved</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Footer