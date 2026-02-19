import logoImage from "../assets/Frame.png";

function Navbar() {
  return (
    <nav className="navbar container">
      
      <div className="logo">
        <img src={logoImage} alt="Logo" />
        <span>Positivus</span>
      </div>

      <ul className="nav-links">
        <li>About us</li>
        <li>Services</li>
        <li>Use Cases</li>
        <li>Pricing</li>
        <li>Blog</li>
      </ul>

      <button className="nav-btn">
        Request a quote
      </button>

    </nav>
  );
}

export default Navbar;
