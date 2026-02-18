import "./Services.css";
import { Link, Outlet } from "react-router-dom";
import { useState } from "react";
import api from '../api/api';

function Services() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("comp1/contact/", {
        username: username,
        email: email,
        message: message,
      });
      console.log (res.data)
      alert ("Success");

    } catch (err) {

      if (err.response && err.response.data) {
        console.error (err);
        alert ("Faild")
      } else {
        alert("Something went wrong!");
        }
      }

    setUsername("");
    setEmail("");
    setMessage("");
  };
  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero d-flex flex-column justify-content-center align-items-center text-center">
        <h4 className="text-light fw-normal mb-2">First Impressions are Everything</h4>
        <h1 className="fw-bold display-3 text-light mb-4">Transform Digital Brands</h1>
        <button className="btn btn-primary btn-lg mb-5"><Link to="/contact" className="nav-link">Contact Us</Link></button>
      </section>

      {/* Services Grid */}
      <section className="container py-5">
        <div className="row mb-5">
          <div className="col-lg-7">
            <span className="text-primary fw-bold">OUR SERVICES</span>
            <h2 className="fw-bold mt-2 mb-0">What We Offer for You</h2>
          </div>
          <div className="col-lg-5 d-flex align-items-center">
            <span className="fs-5 fw-normal ms-lg-4 mt-3 mt-lg-0">
              Beacon Stack deep industry expertise enables global brands to hit the ground running.
            </span>
          </div>
        </div>
        {/* Service cards: 2 rows, 3 per row */}
        <div className="row g-4">
          <ServiceCard
            icon="cloud"
            title="Cloud Engineering"
            text="The fundamental value proposition of speed, agility, cost reduction, scalability, and elasticity makes cloud computing"
          />
          <ServiceCard
            icon="gear"
            title="Digital Engineering"
            text="A digital business takes full advantage of technology in its internal and external operations. Ever since the Internet became widely available"
          />
          <ServiceCard
            icon="grid-3x3-gap"
            title="API Platform Engineering"
            text="Leading organizations across industries are not simply migrating their systems to the cloud. Instead, they are creating modular and flexible open platforms"
          />
          <ServiceCard
            icon="lightbulb"
            title="DevOps Engineering"
            text="DevOps is an approach that brings cross-functional teams to work together using agile methods and automation to deliver business values to customers faster."
          />
          <ServiceCard
            icon="globe"
            title="Customer Multiexperience"
            text="Gartner coined multiexperience as a reference to various permutations of modalities (e.g., touch, voice, gesture), devices, and apps that users interact with."
          />
          <ServiceCard
            icon="grid"
            title="Application Modernization"
            text="In today’s disruptive technology world, your main advantage over digitally native competitors is that their core enterprise systems are modernized."
          />
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills-section d-flex flex-lg-row flex-column align-items-center py-5">
        <div className="skills-content px-4">
          <span className="text-primary fw-bold">OUR SKILLS</span>
          <h2 className="fw-bold mt-2 mb-3">Stay Up, Stay Running & Protected</h2>
          <p className="mb-4">
            Fortune 500 enterprises and established brands trust our software development.
          </p>
          <SkillBar label="EXPERIENCE" value={70} />
          <SkillBar label="DEVELOPMENT" value={80} />
          <SkillBar label="ENGINEERING" value={65} />
          <SkillBar label="ADVISORY" value={58} />
        </div>
        <div className="skills-visual align-self-center px-4 pt-3 pt-lg-0">
          <img
            src="https://images.pexels.com/photos/3184454/pexels-photo-3184454.jpeg?auto=compress&w=420" // Example photo, replace as needed
            alt="Professional working"
            className="img-fluid rounded shadow"
            style={{maxWidth: "420px"}}
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section d-flex flex-lg-row flex-column align-items-center py-5">
        <div className="contact-visual px-4">
          <img
            src="https://cdn-icons-png.flaticon.com/512/561/561127.png" // Example flat icon
            alt="Contact envelope"
            className="img-fluid"
            style={{maxWidth: "280px"}}
          />
        </div>
        <div className="contact-form-content px-4 pt-4 pt-lg-0 flex-grow-1">
          <span className="text-primary fw-bold">GET IN TOUCH</span>
          <h2 className="fw-bold mt-2 mb-3">
            Don`t Be Shy <br />
            Send Us a Message
          </h2>
          <p>
            Whether you’re searching for a new partner or a new career, we want to hear from you! Our direct contact information <a href="#">here</a>.
          </p>
          <form className="d-flex flex-column gap-3 mt-4" onSubmit={handleSubmit}>
            <input type="text" className="form-control" placeholder="Name *" value={username} onChange={(e) => setUsername(e.target.value)} />
            <input type="email" className="form-control" placeholder="Email *" value={email} onChange={(e) => setEmail(e.target.value)} />
            <textarea className="form-control" placeholder="Message..." rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
            <button className="btn btn-primary btn-lg mt-2" type="submit">
              Send a Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

// -- Custom Card and Bar components for clarity --

function ServiceCard({ icon, title, text }) {
  // Example: icon could be bootstrap icon names: 'cloud', 'gear', etc.
  return (
    <div className="col-md-4">
      <div className="service-card p-4 h-100 text-center border rounded bg-white">
        <div className="mb-3">
          <i className={`bi bi-${icon} display-4 text-danger`}></i>
        </div>
        <h4 className="fw-bold mb-2">{title}</h4>
        <p>{text}</p>
      </div>
    </div>
  );
}

function SkillBar({ label, value }) {
  return (
    <div className="mb-4">
      <label className="fw-bold">{label}</label>
      <div className="progress" style={{height: "12px"}}>
        <div
          className="progress-bar"
          role="progressbar"
          style={{width: `${value}%`}}
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={100}
        ></div>
      </div>
      <span className="ms-2">{value}%</span>
    </div>
  );
}

export default Services;
