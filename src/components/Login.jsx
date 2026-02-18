import React from 'react';
import { Link } from 'react-router-dom';



import icon from '../assets/images/icon.jpg';












import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Login() {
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
      

      
       

     

    
         
    
    




    
    <div className="login-page d-flex align-items-center justify-content-center">
      <div className="card login-card shadow">
        <div className="card-body p-5">
          
          <h3 className="text-center mb-4 fw-bold">GIFT NEST</h3>
          <p className="text-center text-muted mb-4">
            Please login to your account
          </p>

          <form>
            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email"
              />
            </div>

            <div className="mb-4">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter password"
              />
            </div>

            <div className="d-grid">
              <button type="submit" className="btn btn-login">
                Login
              </button>
            </div>

            <div className="text-center mt-4">
              <small>
                Don't have an account? <a href="/register">Register</a>
              </small>
            </div>
          </form>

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

export default Login;
