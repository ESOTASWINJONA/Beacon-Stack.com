import './App.css';
import './index.css';
import { Link, Outlet } from "react-router-dom";

const caseStudyImages = [
  "/img",
  "/img",
  "/img",
  "/img",
  "/img",
  "/img"
];


function App() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center" href="#">
            <img src="/bs.png" alt="Logo" width="40" height="40" className="d-inline-block align-text-top" />
            <span className="logo-text ms-2 fs-4 fw-bold">BEACON STACK</span>
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fs-5">
              <li className="nav-item btn btn-secondary"><Link to="/" className="nav-link">Home</Link></li>
              <li className="nav-item"><Link to="/services" className="nav-link">Services</Link></li>
              <li className="nav-item"><Link to="/clients" className="nav-link">Clients</Link></li>
              <li className="nav-item"><Link to="/about" className="nav-link">About Us</Link></li>
            </ul>
            <button className="btn btn-primary"><Link to="/contact" className="nav-link">Contact Us</Link></button>
          </div>
        </div>
      </nav>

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
    <form className="row g-3 justify-content-center mt-4">
      <div className="col-md-3">
        <input type="text" className="form-control" placeholder="Your Name" />
      </div>
      <div className="col-md-3">
        <input type="email" className="form-control" placeholder="Your Email" />
      </div>
      <div className="col-md-3">
        <input type="text" className="form-control" placeholder="Company" />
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

export default App;