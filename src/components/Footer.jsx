import { FaLinkedinIn, FaFacebookF, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer-wrapper"> 
      <div className="container footer-black-card"> 
        
        <div className="footer-top">
          <h3 className="footer-logo">Positivus</h3>
          <div className="footer-links">
            <a href="#">About us</a>
            <a href="#">Services</a>
            <a href="#">Use Cases</a>
            <a href="#">Pricing</a>
            <a href="#">Blog</a>
          </div>
          <div className="footer-socials">
            <div className="icon-circle"><FaLinkedinIn /></div>
            <div className="icon-circle"><FaFacebookF /></div>
            <div className="icon-circle"><FaTwitter /></div>
          </div>
        </div>

        <div className="footer-middle">
          <div className="contact-info">
            <span className="contact-label">Contact us:</span>
            <p>Email: info@positivus.com</p><br></br>
            <p>Phone: 555-567-8901</p><br></br>
            <p>Address: 1234 Main St<br></br> Moonstone City, Stardust State 12345</p>
          </div>

          <div className="newsletter-box">
            <input type="email" placeholder="Email" />
            <button className="subscribe-btn">Subscribe to news</button>
          </div>
        </div>

        <div className="footer-bottom">
          <hr className="footer-line" />
          <div className="footer-legal">
            <p>© 2023 Positivus. All Rights Reserved.</p>
            <a href="#">Privacy Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;