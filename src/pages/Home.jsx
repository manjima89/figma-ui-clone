import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Process from "../components/Process";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

import logo from "../assets/Logotypes.png";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <div className="clients container">
        <img src={logo} alt="Logos" />
      </div>
      <Services />
      <Process />
      <Testimonials />
      <Footer />
    </>
  );
}

export default Home;
