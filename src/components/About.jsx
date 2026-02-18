import React from 'react';
import { Link } from 'react-router-dom';



import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/caimg3.jpg';










import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function About() {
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




      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-md-6">
              <img src={image1} alt="About" className="img-fluid about-img" />
            </div>

            <div className="col-md-6 mt-2">
              <h2 className="fw-bold mb-3"> About Our GIFTNEST</h2>
              <p className="text-muted">
                We started with a simple idea — every gift should feel personal.
                Our mission is to help people celebrate moments with meaningful,
                customised, and beautifully crafted gifts.
              </p>

              <p className="text-muted">
                From birthdays to anniversaries, we bring emotions into every
                product we create. Each item is carefully selected to make your
                loved ones smile.
              </p>
            </div>

          </div>
        </div>
      </section>


  
      <section className="py-5 about-values">
        <div className="container text-center">
          <h2 className="fw-bold mb-5">What Makes Us Special</h2>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="value-box">
                <h5>🎁 Thoughtful Selection</h5>
                <p>We curate gifts that are memorable.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="value-box">
                <h5>✨ Personalisation</h5>
                <p>Add names, photos and messages to every gift.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="value-box">
                <h5>❤️ Made With Care</h5>
                <p>Each order is packed with love and attention.</p>
              </div>
            </div>

          </div>
        </div>
      </section>


    
      <section className="about-strip text-center py-4">
        <div className="container">
          <p className="mb-0">
            Delivering smiles across every celebration and occasion.
          </p>
        </div>
      </section>








    <div>

      
      <section className="services-header text-center py-5">
        <div className="container">
          <h1 className="fw-bold">Our Services</h1>
          <p className="text-muted">
            We help you make every occasion memorable with thoughtful gifting.
          </p>
        </div>
      </section>


      
      <section className="py-5">
        <div className="container">
          <div className="row g-4">

            <div className="col-md-4">
              <div className="service-card text-center">
                <div className="service-icon">🎁</div>
                <h5 className="fw-bold">Personalised Gifts</h5>
                <p className="text-muted">
                  Customise gifts with names, photos and messages to make them
                  truly special.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card text-center">
                <div className="service-icon">✨</div>
                <h5 className="fw-bold">Gift Packaging</h5>
                <p className="text-muted">
                  Elegant wrapping and presentation to enhance your surprise.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card text-center">
                <div className="service-icon">🚚</div>
                <h5 className="fw-bold">Home Delivery</h5>
                <p className="text-muted">
                  Safe and quick delivery to ensure your gifts arrive on time.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card text-center">
                <div className="service-icon">🎉</div>
                <h5 className="fw-bold">Occasion Combos</h5>
                <p className="text-muted">
                  Ready-made gift combos for birthdays, anniversaries and more.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card text-center">
                <div className="service-icon">🧸</div>
                <h5 className="fw-bold">Handmade Gifts</h5>
                <p className="text-muted">
                  Unique handcrafted items designed with creativity and care.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card text-center">
                <div className="service-icon">💼</div>
                <h5 className="fw-bold">Corporate Orders</h5>
                <p className="text-muted">
                  Bulk gifting solutions for offices and professional events.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>


  


</div>

<br></br>

<section className="py-5 testimonials">
  <div className="container text-center">
    <h2 className="fw-bold mb-5">What Our Customers Say 💬</h2>

    <div className="row g-4">

      <div className="col-md-4">
        <div className="testimonial-card">
          <p>
            “The personalised mug was beautiful! My friend loved it so much.”
          </p>
          <h6 className="fw-bold mt-3">— Priya</h6>
        </div>
      </div>

      <div className="col-md-4">
        <div className="testimonial-card">
          <p>
            “Very fast delivery and the gift packing was amazing.”
          </p>
          <h6 className="fw-bold mt-3">— Karthik</h6>
        </div>
      </div>

      <div className="col-md-4">
        <div className="testimonial-card">
          <p>
            “Best place to buy surprise gifts. Will order again!”
          </p>
          <h6 className="fw-bold mt-3">— Anjali</h6>
        </div>
      </div>

    </div>
  </div>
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
    
    export default About;
    
       

   
    