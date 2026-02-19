import heroImage from "../assets/Illustration.png";

function Hero() {
  return (
    <section className="hero container">
      
      <div className="hero-left">
        <h1>
          Navigating the <br />
          digital landscape <br />
          for success
        </h1>

        <p>
          Our digital marketing agency helps businesses grow and succeed online
          through a range of services including SEO, PPC, social media marketing,
          and content creation.
        </p>

        <button className="hero-btn">
          Book a consultation
        </button>
      </div>

      <div className="hero-right">
        <img 
          src={heroImage} 
          alt="Digital Marketing Illustration" 
          className="hero-image"
        />
      </div>

    </section>
  );
}

export default Hero;
