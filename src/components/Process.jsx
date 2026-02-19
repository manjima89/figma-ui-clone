import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";


function ProcessItem({ content, number, title}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`process-item ${isOpen ? "open" : ""}`}>

      {isOpen && (
        <div className="process-body">
          <hr />
          <p>{content}</p>
        </div>
      )}
      <br></br><br></br>
      <div className="process-item-header" onClick={() => setIsOpen(!isOpen)}>
        <div className="process-title">
          <span className="process-number">{number}</span>
          <h3>{title}</h3>
        </div>
        <div className="process-icon">
          {isOpen ? <FiMinus /> : <FiPlus />}
        </div>
      </div>
      
      
    </div>
  );
}

function Process() {
  const processData = [
    {
      
      content: "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
      number: "01",
      title: "Consultation"
    },
    {
      number: "02",
      title: "Research and Strategy Development",
      content: "We conduct thorough research to build a strategy that fits your unique market position."
    }
  ];

  return (
    <section className="process container">
      <div className="process-header">
        <h2 className="highlight-title">Our Working Process</h2>
        <p className="process-desc">
          Step-by-Step Guide to Achieving Your Business Goals
        </p>
      </div>

      <div className="process-list">
        {processData.map((item, index) => (
          <ProcessItem key={index} {...item} />
        ))}
      </div>
    </section>
  );
}

export default Process;