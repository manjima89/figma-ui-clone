import ServicesBlock from "../assets/Services block.png"; 

function Services() {
  return (
    <section className="services container">

      <div className="services-header">
        <h2 className="highlight-title">Services</h2>
        <p className="services-desc">
          At our digital marketing agency, we offer a range of services to
          help businesses grow and succeed online.
        </p>
      </div>

      <div className="services-image">
        <img src={ServicesBlock} alt="Services Block" className="w-full h-auto" />
      </div>

    </section>
  );
}

export default Services;
