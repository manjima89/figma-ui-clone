import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import React, { useState } from "react";
import { HiOutlineArrowNarrowLeft, HiOutlineArrowNarrowRight } from "react-icons/hi";

function Testimonials() {

  const [index, setIndex] = useState(0);

  const handlePrev = () => setIndex(index === 0 ? 2 : index - 1);
  const handleNext = () => setIndex(index === 2 ? 0 : index + 1);

  return (
    <section className="testimonials container">
      <div className="section-header">
        <h2 className="highlight-title">Testimonials</h2>
        <p className="section-desc">
          Hear from Our Satisfied Clients: Read Our Testimonials to Learn More
          About Our Digital Marketing Services
        </p>
      </div>

      <div className="black-card">
        <div className="slider-window">
          <div 
            className="slider-track" 
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {[0, 1, 2].map((i) => (
              <div className="slide" key={i}>
                <div className="bubble">
                  <p>
                    "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."
                  </p>
                </div>
                <div className="author">
                  <h4>John Smith</h4>
                  <p>Marketing Director at XYZ Corp</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="controls">
          <HiOutlineArrowNarrowLeft className="arrow" onClick={handlePrev} />
          
          <div className="dots">
            {[0, 1, 2].map((i) => (
              <span 
                key={i} 
                className={index === i ? "active" : ""} 
                onClick={() => setIndex(i)}
              ></span>
            ))}
          </div>

          <HiOutlineArrowNarrowRight className="arrow" onClick={handleNext} />
        </div>
      </div>
    </section>
  );
}

export default Testimonials;