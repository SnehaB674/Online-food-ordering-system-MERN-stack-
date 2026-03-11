import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
                 <img src={assets.logo} alt="" />
                 <p>Div Delights food ordering gives customers the freedom and choice to place an order at virtually any time,from anywhere,
                     saving the time and resources typically spent on travelling to pick up a meal.</p>
                 <div className="footer-social-icon">
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                 </div>
            </div>
            
            <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy policy</li>
                </ul>
            </div>
            <div className="footer-content-right">
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>+91 9876543210</li>
                    <li>Contact@divdelights27@gmail.com</li>
                </ul>
            </div>          
        </div>
        <hr />
        <p className="footer-copy-right">Copyright 2024 @ Indhu.com - All Right Reserved. </p>
    </div>
  )
}

export default Footer
