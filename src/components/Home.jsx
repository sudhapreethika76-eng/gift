import React from 'react';
import { Link } from 'react-router-dom';



import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/caimg2.jpg';

import image2 from '../assets/images/bimg1.jpg';
import image3 from '../assets/images/bimg2.jpg';
import image4 from '../assets/images/bimg3.jpg';








import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Home() {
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
      

      
       

     

    
                

      
    <div>

  
      <section className="home-split py-5">
        <div className="container">
          <div className="row align-items-center">

        
            <div className="col-md-6">
              <h1 className="fw-bold display-6">
                Gifts That Speak From Heart 💝
              </h1>
              <p className="text-muted mt-3">
                Discover personalised, handmade and memorable gifts
                crafted to make every moment unforgettable.
              </p>

              <Link
                    to="/Products"
                    className="btn btn-primary"
                  >
                    Explore Gifts
                  </Link>
            </div>

      
            <div className="col-md-6 text-center">
              <img src={image1} alt="Gift" className="img-fluid hero-img" />
            </div>

          </div>
        </div>
      </section>


  
      <section className="py-4 text-center intro-strip">
        <p className="mb-0">
          🎁 Personalised Gifts | 🚚 Fast Delivery | ❤️ Made With Love
        </p>
      </section>


    
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-5">Shop By Occasion</h2>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="occasion-card">
                <img src={image2} alt="Birthday" />
                <div className="overlay">
                  <h5>Birthday Surprises</h5>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="occasion-card">
                <img src={image3} alt="Anniversary" />
                <div className="overlay">
                  <h5>Love & Anniversary</h5>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="occasion-card">
                <img src={image4} alt="Custom" />
                <div className="overlay">
                  <h5>Customised Gifts</h5>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>






<section className="py-5 bg-white">
  <div className="container text-center">
    <h2 className="fw-bold mb-4">Why Choose Us?</h2>

    <div className="row g-4">

      <div className="col-md-4">
        <div className="why-box">
          <div className="why-icon">🎁</div>
          <h5>Unique Gifts</h5>
          <p className="text-muted">
            Carefully curated gifts you won't find anywhere else.
          </p>
        </div>
      </div>

      <div className="col-md-4">
        <div className="why-box">
          <div className="why-icon">✨</div>
          <h5>Personalisation</h5>
          <p className="text-muted">
            Add names, photos and messages to make it special.
          </p>
        </div>
      </div>

      <div className="col-md-4">
        <div className="why-box">
          <div className="why-icon">🚚</div>
          <h5>Fast Delivery</h5>
          <p className="text-muted">
            Safe packaging & Safe drive and quick delivery at your doorstep.
          </p>
        </div>
      </div>

    </div>
  </div>
</section>
  

      

<br></br>





    
      <section className="text-center py-5 home-final">
        <h3 className="fw-bold">Create Smiles With Every Gift ✨</h3>
        <p className="text-muted">Find something meaningful today.</p>
        

<Link to="/Products"
                    className="btn btn-dark"
                  >
                    Start shopping
                  </Link>

      </section>
    </div>
  

  <br></br>

                  
          
            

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

export default Home;
