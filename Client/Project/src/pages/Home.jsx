import './Home.css';
import { Link, Outlet } from "react-router-dom";
import { useState } from "react";
import api from '../api/api';

const caseStudyImages = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLsom-nb5xjKUKTd_z561_bT8XDXdz9_Z_Gg&s",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGD2U4E5WLUmZEFEsrn6_GlkYAo8RwQGHcSI7VgC-1&s",
  "data:image/jpeg;base64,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",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9B6t2ou7ravoEb0LXwmz96q7gHSLxkdd8n_IBloCR&s",
  "data:image/jpeg;base64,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",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3faSqhm9LGW4N3EcfBmAVMx6eGREfnr1RVQ&s"
];


function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("comp1/consultancy/", {
        name: name,
        email: email,
        company: company,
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

    setName("");
    setEmail("");
    setCompany("");
  };

  return (
    <>
{/* Slide 1: Hero */}
<section className="hero-slide d-flex align-items-center justify-content-center text-center">
  <div className="container">
    <h1 className="display-2 fw-bold">
      Make your Clinic Profitable <br />with LYFnGO Practice Management System
    </h1>
    <button
  className="btn btn-primary btn-lg mt-4"
  onClick={() => {
    const section = document.getElementById("consultancy-section");
    const yOffset = -280; // Adjust this offset to prevent the section from being hidden (e.g., behind fixed headers)
    if (section) {
      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }}
>
  Get in Touch
</button>

  </div>
</section>

      {/* Slide 2: What We Do */}
      <section className="section-white py-5">
        <div className="container d-flex flex-wrap align-items-center">
          <div className="col-lg-6">
            <img
              src="/pd.jpg"
              alt="Product Development"
              className="img-fluid rounded shadow"
            />
          </div>
          <div className="col-lg-6 px-4">
            <h3>Product Development for Better Business</h3>
            <p>
              We are a software development services company. We enable your enterprise
              to be more engaging, insightful, predictive, and efficient by adopting the
              technology advancements of the digital revolution and by supporting you from ideation to launch and beyond.
            </p>
            <ul>
              <li>Digital Engineering Services</li>
              <li>Cloud Engineering Services</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Slide 3: Why RigelSoft */}
      <section className="section-red text-white py-5 text-center">
        <div className="container">
          <h2>Why BEACON STACK</h2>
          <p className="mb-5">
            We started out as a software product company and inherited the engineering culture of innovation...
          </p>
          <div className="row text-center">
            <div className="col">
              <h1>14+</h1>
              <p>Years in Business</p>
            </div>
            <div className="col">
              <h1>2+</h1>
              <p>Global Offices</p>
            </div>
            <div className="col">
              <h1>20+</h1>
              <p>Clients</p>
            </div>
            <div className="col">
              <h1>20+</h1>
              <p>Referenceable Clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 4: Latest Case Studies */}
  <section className="section-grey py-5">
  <div className="container">
    <h2 className="text-center mb-4">Our Latest Case Studies</h2>
    <div className="row g-3">
      {caseStudyImages.map((img, i) => (
        <div className="col-12 col-md-4" key={i}>
          <div className="case-study-box rounded shadow overflow-hidden">
            <img
              src={img}
              alt={`Case Study ${i + 1}`}
              className="img-fluid w-100"
              style={{ height: "240px", objectFit: "cover", display: "block" }}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


{/* Slide 5: Clients */}
<section className="section-white py-5 text-center">
  <div className="container">
    <div className="row g-4 justify-content-center align-items-center">
      {[
        { file: 'ibm.png', alt: 'IBM Logo' },
        { file: 'hp.png', alt: 'HP Logo' },
        { file: 'csc.png', alt: 'CSC Logo' },
        { file: 'microsoft.png', alt: 'Microsoft Logo' },
        { file: 'panasonic.png', alt: 'Panasonic Logo' },
        { file: 'google.png', alt: 'Google Logo' }
      ].map(logo => (
        <div className="col-auto" key={logo.alt}>
          <div className="partner-logo rounded p-3 shadow">
            <img
              src={`/${logo.file}`}
              alt={logo.alt}
              style={{ maxWidth: '120px', maxHeight: '30px', objectFit: 'contain' }}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
      {/* Slide 6: Testimonials */}
<section id="testimonials-section" className="section-red text-white py-5 text-center">
  <div className="container">
    <h2>What People Say About Beacon Stack</h2>
    <p>We always connected dots across ecosystems</p>
    <button className="btn btn-primary btn-outline-light mt-3">
      <Link to="/contact" className="nav-link">Contact Us</Link>
    </button>
  </div>
</section>

{/* Slide 7: Free Consultancy */}
<section id="consultancy-section" className="section-dark text-white py-5">
  <div className="container text-center">
    <h2>Get a Free Consultancy</h2>
    <form className="row g-3 justify-content-center mt-4" onSubmit={handleSubmit}>
      <div className="col-md-3">
        <input type="text" className="form-control" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)}/>
      </div>
      <div className="col-md-3">
        <input type="email" className="form-control" placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)}/>
      </div>
      <div className="col-md-3">
        <input type="text" className="form-control" placeholder="Company" value={company} onChange={(e) => setCompany(e.target.value)}/>
      </div>
      <div className="col-md-2">
        <button className="btn btn-light w-100" type="submit">
          Free Consultancy
        </button>
      </div>
    </form>
  </div>
</section>

      {/* Slide 8: Services */}
      <section className="section-white py-5">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-44 mb-3 text-white rounded p-4">
              <h4>DevOps Engineering</h4>
              <p>Brings cross-functional teams to work together with agile & automation.</p>
            </div>
            <div className="col-md-44 mb-3 text-white rounded p-4">
              <h4>Customer Multiexperience</h4>
              <p>Various modalities e.g. touch, voice, gesture.</p>
            </div>
            <div className="col-md-44 mb-3 text-white rounded p-4">
              <h4>Application Modernization</h4>
              <p>Digitally native competitors advantage.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 9: What We Offer */}
      <section className="section-white py-5">
        <div className="container">
          <h2 className="mb-4">What We Offer for You</h2>
          <div className="row">
            <div className="col-md-4 mb-3 border border-black">
              <h5>Cloud Engineering</h5>
              <p>Value proposition of speed, cost, scalability, and elasticity.</p>
            </div>
            <div className=" col-md-4 mb-3 border border-black">
              <h5>Digital Engineering Services</h5>
              <p>Full advantage of tech in internal and external operations.</p>
            </div>
            <div className="col-md-4 mb-3 border border-black">
              <h5>API Platform Engineering</h5>
              <p>Creating modular & flexible API platforms.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 10: Skills */}
      <section className="section-grey py-5">
        <div className="container">
          <h2>Stay Up, Stay Running & Protected</h2>
          <p>Fortune 500 enterprises trust our software development.</p>
          <div className="progress my-2" style={{ height: '28px' }}>
            <div className="progress-bar" role="progressbar" style={{ width: '70%' }}>Experience 70%</div>
          </div>
          <div className="progress my-2" style={{ height: '28px' }}>
            <div className="progress-bar bg-dark" role="progressbar" style={{ width: '60%' }}>Development 60%</div>
          </div>
          <div className="progress my-2" style={{ height: '28px' }}>
            <div className="progress-bar bg-secondary" role="progressbar" style={{ width: '65%' }}>Engineering 65%</div>
          </div>
        </div>
      </section>

      {/* Slide 12: Footer */}
      <footer className="footer bg-dark text-light py-4">
        <div className="container">
          <div className="row">
            <div className="col-md-3">
              <a className="navbar-brand d-flex align-items-center" href="#">
            <img src="/bs.png" alt="Logo" width="40" height="40" className="d-inline-block align-text-top" />
            <span className="logo-text ms-2 fs-4 fw-bold">BEACON STACK</span>
              </a>
              <p className="mt-2">
                We are a software development services company with thought leadership in engineering digital solutions.
              </p>
            </div>
            <div className="col-md-2">
              <h5 className="text-primary">Company</h5>
              <ul className="list-unstyled">
                <li><a href="#" className="footer-link">About Us</a></li>
                <li><a href="#" className="footer-link">Our Values</a></li>
                <li><a href="#" className="footer-link">Careers</a></li>
              </ul>
            </div>
            <div className="col-md-3">
              <h5 className="text-primary">Services</h5>
              <ul className="list-unstyled">
                <li>Cloud Engineering</li>
                <li>Digital Engineering</li>
                <li>API Platform Engineering</li>
                <li>DevOps Engineering</li>
                <li>Customer Multiexperience</li>
                <li>Application Modernization</li>
              </ul>
            </div>
            <div className="col-md-2">
              <h5 className="text-primary">Products</h5>
              <ul className="list-unstyled">
                <li>Clinic Management</li>
                <li>Medical EMR</li>
                <li>Practice Management Software</li>
                <li>Fitness Management Software</li>
              </ul>
            </div>
            <div className="col-md-2">
              <h5 className="text-primary">Contact Us</h5>
              <address>
                <strong>ASIA Headquarter</strong><br />
                22 Sin Ming Lane, #06-76, Midview City, Singapore - 573 969.<br />
                Email: <a href="mailto:contactus@rigelsoft.com" className="footer-link">contactus@rigelsoft.com</a><br />
                Phone: +91-95005 95500
              </address>
              <address className="mt-3">
                <strong>India</strong><br />
                Coimbatore Office:<br />
                FP-114, 1st Floor, 1st Block, Jain Cambrae East, Avinashi Road, Peelamedu,<br />
                Coimbatore, Tamil Nadu - 641004.
              </address>
            </div>
          </div>
          <hr className="text-secondary" />
          <div className="text-center">© 2022 Beacon Stack. All Rights Reserved.</div>
        </div>
      </footer>
    </>
  );
}

export default Home;