import React from 'react';
import { Link } from 'react-router-dom';



import icon from '../assets/images/icon.jpg';

import image1 from '../assets/images/caimg3.jpg';










import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Contact() {
  return (
    <>
    
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: ' pink' }}
      >
        <div className="container-fluid">
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              style={{ width: '45px', height: '45px', borderRadius: '10px' }}
            />
    GIFT NEST
          </Link>

          <button
            className="navbar-toggler bg-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-1">
                <Link to="/" className="nav-link text-white">Home</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/Products" className="nav-link text-white">Products</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/about" className="nav-link text-white">About us</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/contact" className="nav-link text-white">Contact Us</Link>
              </li>
            
          
        

      

      {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        
        {/* Login Button */}
        <li className="nav-item mx-2">
                  <Link
                    to="/login"
                    className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                  >
                    Login
                  </Link>
         
          </li>
          
          </ul>
    </div>



  </div>
</nav>
      

      
       

     

    <div className="container my-5">

    
      <div className="text-center mb-5">
        <h2 className="fw-bold">Contact Us</h2>
        <p className="text-muted">
          We'd love to hear from you. Send us a message or visit our store.
        </p>
      </div>

      <div className="row g-4">

    
        <div className="col-lg-6">
          <div className="p-4 shadow-sm bg-white rounded">

            <h4 className="mb-3">Send a Message</h4>

            <form>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-control" placeholder="Enter your name" />
              </div>

              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-control" placeholder="Enter your email" />
              </div>

              <div className="mb-3">
                <label className="form-label">Subject</label>
                <input type="text" className="form-control" placeholder="Subject" />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  rows="4"
                  className="form-control"
                  placeholder="Write your message..."
                ></textarea>
              </div>

              <button type="submit" className="btn dark-btn">
                Send Message
              </button>
            </form>

          </div>
        </div>

    
        <div className="col-lg-6">

          
          <div className="p-4 shadow-sm bg-white rounded mb-4">
            <h4 className="mb-3">Our Store</h4>
            <p className="mb-1"><strong>Address:</strong> 145/thiruvalluvar Street, Dharmapuri</p>
            <p className="mb-1"><strong>Phone:</strong> +91 9360814468</p>
            <p className="mb-1"><strong>Email:</strong> @giftnest.com</p>
            <p><strong>Working Hours:</strong> 10 AM – 8 PM</p>
          </div>

        
          <div className="rounded overflow-hidden shadow-sm">
            <iframe
              title="map"
              src="https://www.google.com/maps?q=Chennai&output=embed"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>

        </div>

      </div>
    </div>
  

    
    




    
                  
          
                

      
    
          
                 
                  
          
            













    <footer className="footer-peach text-white pt-5 pb-3">
  <div className="container-fluid px-0">
    <div className="row gx-0">

      <div className="col-md-4 mb-4 px-4">
        <h4 className="fw-bold">🎁 GiftNest</h4>
        <p className="small">
          Making every moment special with personalised and
          memorable gifts for your loved ones.
        </p>
      </div>

    
      <div className="col-md-4 mb-4 px-4">
        <h6 className="fw-bold">Quick Links</h6>
        <ul className="list-unstyled small">
          <li><Link to="/" className="footer-link">Home</Link></li>
          <li><Link to="/Products" className="footer-link">Shop</Link></li>
          <li><Link to="/About" className="footer-link">About</Link></li>
          <li><Link to="/Contact" className="footer-link">Contact</Link></li>
        </ul>
      </div>

    
      <div className="col-md-4 mb-4 px-4">
        <h6 className="fw-bold">Contact Us</h6>
        <p className="small mb-1">📍 Dharmapuri, Tamil Nadu</p>
        <p className="small mb-1">📞 +91 9360814468</p>
        <p className="small">✉️ giftnest.com</p>
      </div>

    </div>

    <div className="text-center py-3 small border-top border-light">
      © 2026 GiftNest. Made with ❤️ for happy gifting.
    </div>
  </div>
</footer>

  
          


    
          
    
          
    </>
  );
}

export default Contact;
