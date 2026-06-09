import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="footer-container">
        <div className="footer-col footer-info">
          <div className="footer-logo"><img src="/imgs/logo.svg" alt="logo" /></div>
          <div className="footer-contact">
            <p className="contact-address">Address: 1234 Fashion Street, Suite 567,<br />New York, NY 10001</p>
            <p className="contact-email">Email: <a href="mailto:info@fashionshop.com">info@fashionshop.com</a></p>
            <p className="contact-phone">Phone: <span>(212) 555-1234</span></p>
          </div>
          <a href="#" className="get-direction-link">Get direction <span className="arrow-placeholder">↗</span></a>
          
          <div className="footer-socials">
            <div className="social-icon-placeholder"><i className="fa-brands fa-facebook-f"></i></div>
            <div className="social-icon-placeholder"><i className="fa-brands fa-x-twitter"></i></div>
            <div className="social-icon-placeholder"><i className="fa-brands fa-instagram"></i></div>
            <div className="social-icon-placeholder"><i className="fa-brands fa-tiktok"></i></div>
            <div className="social-icon-placeholder"><i className="fa-brands fa-pinterest"></i></div>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Help</h4>
          <ul className="footer-links">
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Returns + Exchanges</a></li>
            <li><a href="#">Shipping</a></li>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">FAQ's</a></li>
            <li><a href="#">Compare</a></li>
            <li><a href="#">My Wishlist</a></li>
          </ul>
        </div>

    
        <div className="footer-col">
          <h4 className="footer-heading">About us</h4>
          <ul className="footer-links">
            <li><a href="#">Our Story</a></li>
            <li><a href="#">Visit Our Store</a></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Account</a></li>
          </ul>
        </div>

  
        <div className="footer-col footer-newsletter">
          <h4 className="footer-heading">Sign Up for Email</h4>
          <p className="newsletter-desc">
            Sign up to get first dibs on new arrivals, sales, exclusive content, events and more!
          </p>
          
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email...." className="newsletter-input" />
            <button className="newsletter-btn">Subscribe <span className="btn-arrow">↗</span></button>
          </div>

          <div className="top-bar-right">
                        <div className="currency-lang">
                            <select className="dropdown-select">
                                <option>USD</option>
                                <option>EUR</option>
                                <option>EUR</option>
                                <option>VND</option>
                            </select>
                        </div>
                        <div className="language-select">
                            <select className="dropdown-select">
                                <option>English</option>
                                <option>العربية</option>
                                <option>简体中文</option>
                                <option>اردو</option>
                            </select>
                        </div>
                    </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <div className="copyright">
            © 2025 Ecomus Store. All Rights Reserved
          </div>
          <div className="payment-gateways">
            <span className="payment-badge-placeholder"><img src="/imgs/visa.png" alt="VISA" /></span>
            <span className="payment-badge-placeholder"><img src="/imgs/img-1.png" alt="PayPal" /></span>
            <span className="payment-badge-placeholder"><img src="/imgs/img-2.png" alt="Mastercard" /></span>
            <span className="payment-badge-placeholder"><img src="/imgs/img-3.png" alt="AMEX" /></span>
            <span className="payment-badge-placeholder"><img src="/imgs/img-4.png" alt="Discover" /></span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer