import React from 'react';
import { Link } from 'react-router-dom';



import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/pimg1.avif';
import image2 from '../assets/images/pimg7.jpg';
import image3 from '../assets/images/pimg8.avif';


import image4 from '../assets/images/pimg2.avif';
import image5 from '../assets/images/pimg3.jpg';
import image6 from '../assets/images/pimg4.avif';
import image7 from '../assets/images/pimg5.avif';
import image8 from '../assets/images/pimg6.jpg';
import image9 from '../assets/images/pimg8.avif';
import image10 from '../assets/images/pimg9.avif';
import image11 from '../assets/images/pimg10.avif';
import image12 from '../assets/images/pimg11.jpg';
import image13 from '../assets/images/pimg12.avif';









import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Products() {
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
      

      
       

      {/* Heading */}
      <div className="container text-center mt-4">
        <h2>Our Gifts Collection 🎁</h2>
        <p>Find the perfect surprise for every occasion</p>
      </div>

      {/* Search */}
      <div className="container mb-4">
        <div className="row">
          <div className="col-md-6 mx-auto">
            <input type="text" className="form-control" placeholder="Search gifts..." />
          </div>
        </div>
      </div>

      
          
                    
          <div className="container py-5">
  <div className="row justify-content-center g-4">

    {/* Product 1 */}
    <div className="col-lg-4 col-md-6 col-sm-12 d-flex">
      <div className="card product-card w-100">
        <img src={image1} className="card-img-top product-img" alt="Mug" />

        <div className="card-body text-center">
          <h5 className="fw-bold">Custom Photo Mug</h5>
          <p className="text-muted">Add your memory to a mug</p>
          <h6 className="fw-bold text-primary">₹399</h6>
          <h5 className="text-success small">✨ Personalise Available</h5>

  
        </div>
      </div>
    </div>

    {/* Product 2 */}
    <div className="col-lg-4 col-md-6 col-sm-12 d-flex">
      <div className="card product-card w-100">
        <img src={image2} className="card-img-top product-img" alt="Combo" />

        <div className="card-body text-center">
          <h5 className="fw-bold">Teddy + Chocolate Combo</h5>
          <p className="text-muted">Perfect surprise combo</p>
          <h6 className="fw-bold text-primary">₹899</h6>
          <h5 className="small">🎁 Free Greeting Card</h5>

      
        </div>
      </div>
    </div>

    {/* Product 3 */}
    <div className="col-lg-4 col-md-6 col-sm-12 d-flex">
      <div className="card product-card w-100">
        <img src={image3} className="card-img-top product-img" alt="Lamp" />

        <div className="card-body text-center">
          <h5 className="fw-bold">LED Photo Lamp</h5>
          <p className="text-muted">Glow with your favorite photo</p>
          <h6 className="fw-bold text-primary">₹1299</h6>
          <h5 className="small">✨ Premium Gift</h5>

          
        </div>
      </div>
    </div>

  </div>
</div>
     
    

      
    

              
    <div className="container my-5">

      <h2 className="text-center mb-4">Explore Our Collections 🎁</h2>

      <div className="accordion" id="giftAccordion">

        {/* 1. Personalised Gifts */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button" data-bs-toggle="collapse" data-bs-target="#personalised">
              🎀 Personalised Gifts
            </button>
          </h2>
          <div id="personalised" className="accordion-collapse collapse show">
            <div className="accordion-body">
              <div className="row">
                {[
                  "Photo Printed Mug",
                  "Name Engraved Keychain",
                  "Custom Photo Frame",
                  "Personalised Cushion",
                  "Magic Mug",
                  "Name Printed Pen",
                  "Custom LED Photo Lamp",
                  "Photo Calendar"
                ].map((item, index) => (
                  <div className="col-md-3 mb-3" key={index}>
                    <div className="card p-3 text-center shadow-sm">
                      <p>{item}</p>
                      <small className="text-success">Upload Photo + Enter Name</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2. Combo Gifts */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#combo">
              🍫 Gift Combo Sets
            </button>
          </h2>
          <div id="combo" className="accordion-collapse collapse">
            <div className="accordion-body">
              <ul className="list-group">
                <li className="list-group-item">Chocolate + Teddy + Greeting Card</li>
                <li className="list-group-item">Mug + Chocolates Combo</li>
                <li className="list-group-item">Photo Frame + Flowers</li>
                <li className="list-group-item">Snack Hamper Box</li>
                <li className="list-group-item">Self-Care Gift Box</li>
                <li className="list-group-item">Mini Celebration Kit</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 3. Birthday Gifts */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#birthday">
              🎂 Birthday Gifts
            </button>
          </h2>
          <div id="birthday" className="accordion-collapse collapse">
            <div className="accordion-body">
              <div className="row">
                {[
                  "Birthday Explosion Box",
                  "Cake + Gift Combo",
                  "Funny Quote Mug",
                  "Birthday Sash & Props",
                  "Surprise Box with Messages",
                  "Cute Soft Toys"
                ].map((item, index) => (
                  <div className="col-md-4 mb-3" key={index}>
                    <div className="card p-3 text-center shadow-sm">{item}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4. Love Gifts */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#love">
              ❤️ Love & Anniversary Gifts
            </button>
          </h2>
          <div id="love" className="accordion-collapse collapse">
            <ul className="list-group">
              <li className="list-group-item">Couple Photo Frame</li>
              <li className="list-group-item">Love Message Bottle</li>
              <li className="list-group-item">Heart LED Lamp</li>
              <li className="list-group-item">Romantic Gift Hamper</li>
              <li className="list-group-item">Couple Keychains</li>
              <li className="list-group-item">Reasons I Love You Cards Box</li>
            </ul>
          </div>
        </div>

        {/* 5. Kids Gifts */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#kids">
              🧸 Kids Gifts
            </button>
          </h2>
          <div id="kids" className="accordion-collapse collapse">
            <ul className="list-group">
              <li className="list-group-item">Cartoon Soft Toys</li>
              <li className="list-group-item">Puzzle Games</li>
              <li className="list-group-item">Kids Photo Bottle</li>
              <li className="list-group-item">Art & Craft Kit</li>
              <li className="list-group-item">Personalized School Kit</li>
            </ul>
          </div>
        </div>

        {/* 6. Handmade Gifts */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#handmade">
              🌿 Handmade / Unique Gifts
            </button>
          </h2>
          <div id="handmade" className="accordion-collapse collapse">
            <ul className="list-group">
              <li className="list-group-item">Handmade Greeting Cards</li>
              <li className="list-group-item">Scented Candles</li>
              <li className="list-group-item">Crochet Toys</li>
              <li className="list-group-item">Wooden Crafts</li>
              <li className="list-group-item">Resin Art Gifts</li>
            </ul>
          </div>
        </div>

        {/* 7. Budget Section */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#budget">
              💰 Budget Gifts
            </button>
          </h2>
          <div id="budget" className="accordion-collapse collapse">
            <div className="accordion-body">
              <h6>Under ₹299</h6>
              <p>Keychains, Mini Frames, Greeting Cards, Small Soft Toys</p>

              <h6>Under ₹599</h6>
              <p>Mugs, Candles, Gift Combos, Desk Decor</p>

              <h6>Premium ₹999+</h6>
              <p>LED Frames, Luxury Hampers, Personalized Lamps, Combo Boxes</p>
            </div>
          </div>
        </div>

      </div>
    </div>

<h5 className="text-muted mt-3 mb-3">Choose beautiful gifts for your loved ones</h5>




<div className="row g-3">

  <div className="col-6 col-sm-6 col-md-4 col-lg-3">
    <div className="card product-card border-0 h-100">
      
      <div className="product-img">
        <img src={image4} alt="Gift"/>
      </div>

      <div className="card-body text-center p-2">


        <h6 className="fw-bold mb-1">
          key chain
        </h6>

       
        <h6 className="text-primary fw-bold mb-2">₹199</h6>

        <button className="btn add-btn btn-success w-100">
          Add to Cart
        </button>
      </div>

    </div>
  </div>





<div className="col-6 col-sm-6 col-md-4 col-lg-3">
    <div className="card product-card border-0 h-100">
      
      <div className="product-img">
        <img src={image5} alt="Gift"/>
      </div>

      <div className="card-body text-center p-2">


        <h6 className="fw-bold mb-1">
          photo frame
        </h6>

  <h6 className="text-primary fw-bold mb-2">₹290</h6>

        <button className="btn add-btn btn-success w-100">
          Add to Cart
        </button>
      </div>

    </div>
  </div>


<div className="col-6 col-sm-6 col-md-4 col-lg-3">
    <div className="card product-card border-0 h-100">
      
      <div className="product-img">
        <img src={image6} alt="Gift"/>
      </div>

      <div className="card-body text-center p-2">
        

        <h6 className="fw-bold mb-1">
          customized cushion
        </h6>
 <h6 className="text-primary fw-bold mb-2">₹150</h6>

      <button className="btn add-btn btn-success w-100">
          Add to Cart
        </button>
      </div>

    </div>
  </div>


<div className="col-6 col-sm-6 col-md-4 col-lg-3">
    <div className="card product-card border-0 h-100">
      
      <div className="product-img">
        <img src={image7} alt="Gift"/>
      </div>

      <div className="card-body text-center p-2">
        

        <h6 className="fw-bold mb-1">
          customized calender
        </h6>

        
        <h6 className="text-primary fw-bold mb-2">₹250</h6>

        <button className="btn add-btn btn-success w-100">
          Add to Cart
        </button>
      </div>

    </div>
  </div>

<div className="col-6 col-sm-6 col-md-4 col-lg-3">
    <div className="card product-card border-0 h-100">
      
      <div className="product-img">
        <img src={image8} alt="Gift"/>
      </div>

      <div className="card-body text-center p-2">
        

        <h6 className="fw-bold mb-1">
          Teddy
        </h6>

       

        <h6 className="text-primary fw-bold mb-2">₹199</h6>

        <button className="btn add-btn btn-success w-100">
          Add to Cart
        </button>
      </div>

    </div>
  </div>

<div className="col-6 col-sm-6 col-md-4 col-lg-3">
    <div className="card product-card border-0 h-100">
      
      <div className="product-img">
        <img src={image9} alt="Gift"/>
      </div>

      <div className="card-body text-center p-2">
    

        <h6 className="fw-bold mb-1">
        LED lamp
        </h6>

        

        <h6 className="text-primary fw-bold mb-2">₹879</h6>

        <button className="btn add-btn btn-success w-100">
          Add to Cart
        </button>
      </div>

    </div>
  </div>




<div className="col-6 col-sm-6 col-md-4 col-lg-3">
    <div className="card product-card border-0 h-100">
      
      <div className="product-img">
        <img src={image10} alt="Gift"/>
      </div>

      <div className="card-body text-center p-2">
  

        <h6 className="fw-bold mb-1">
          message bottle
        </h6>

       

        <h6 className="text-primary fw-bold mb-2">₹299</h6>

      <button className="btn add-btn btn-success w-100">
          Add to Cart
        </button>
      </div>

    </div>
  </div>


<div className="col-6 col-sm-6 col-md-4 col-lg-3">
    <div className="card product-card border-0 h-100">
      
      <div className="product-img">
        <img src={image11} alt="Gift"/>
      </div>

      <div className="card-body text-center p-2">
  

        <h6 className="fw-bold mb-1">
         Gift hamper
        </h6>

       

        <h6 className="text-primary fw-bold mb-2">₹259</h6>

        <button className="btn add-btn btn-success w-100">
          Add to Cart
        </button>
      </div>

    </div>
  </div>

<div className="col-6 col-sm-6 col-md-4 col-lg-3">
    <div className="card product-card border-0 h-100">
      
      <div className="product-img">
        <img src={image12} alt="Gift"/>
      </div>

      <div className="card-body text-center p-2">
        

        <h6 className="fw-bold mb-1">
          scented candles
        </h6>

       

        <h6 className="text-primary fw-bold mb-2">₹199</h6>

        <button className="btn add-btn btn-success w-100">
          Add to Cart
        </button>
      </div>

    </div>
  </div>

<div className="col-6 col-sm-6 col-md-4 col-lg-3">
    <div className="card product-card border-0 h-100">
      
      <div className="product-img">
        <img src={image13} alt="Gift"/>
      </div>

      <div className="card-body text-center p-2">
    
        <h6 className="fw-bold mb-1">
        Desk decor
        </h6>

        
        <h6 className="text-primary fw-bold mb-2">₹369</h6>

        <button className="btn add-btn btn-success w-100">
          Add to Cart
        </button>
      </div>

    </div>
  </div>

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

export default Products;
