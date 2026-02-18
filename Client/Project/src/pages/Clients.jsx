import "./Clients.css";
import { Link, Outlet } from "react-router-dom";

const caseStudies = [
  {
    id: 1,
    img: "https://rigelsoft.com/wp-content/uploads/2021/03/mask_group_4.png",
    tag: "FITNESS MANAGEMENT SOFTWARE",
    title: "All-In-One Gym Management Software",
  },
  {
    id: 2,
    img: "https://rigelsoft.com/wp-content/uploads/2021/03/mask_group_5.png",
    tag: "",
    title: "Driving Growth",
  },
  {
    id: 3,
    img: "https://rigelsoft.com/wp-content/uploads/2021/03/mask_group_6.png",
    tag: "PRACTICE MANAGEMENT SOFTWARE",
    title: "Just what the doctor ordered!",
  },
  {
    id: 4,
    img: "https://rigelsoft.com/wp-content/uploads/2021/03/mask_group_7.png",
    tag: "LYFnGO MEDECLAYM",
    title: "Built-in Rules Engine",
  },
  {
    id: 5,
    img: "https://rigelsoft.com/wp-content/uploads/2021/03/mask_group_8.png",
    tag: "LYFnGO",
    title: "Open a Virtual Clinic Instantly with LYFnGO",
  },
  {
    id: 6,
    img: "https://rigelsoft.com/wp-content/uploads/2021/03/mask_group_9.png",
    tag: "MEDICAL EMR",
    title: "Manage your EMR, your Way",
  },
  {
    id: 7,
    img: "https://rigelsoft.com/wp-content/uploads/2021/03/mask_group_10.png",
    tag: "",
    title: "Data Mining in Medicine",
  },
  {
    id: 8,
    img: "https://rigelsoft.com/wp-content/uploads/2021/03/mask_group_11.png",
    tag: "CLINIC MANAGEMENT",
    title: "Run your Clinic Paperless",
  },
  {
    id: 9,
    img: "https://rigelsoft.com/wp-content/uploads/2021/03/mask_group_12.png",
    tag: "",
    title: "System Management and Organaization",
  },
];

const categories = [
];

function Clients() {
  return (
    <div className="clients-page pb-5">
      <section className="container text-center py-5">
        {/* Header */}
        <span className="text-primary fw-bold">IT EXPERIENCE</span>
        <h1 className="display-4 fw-bold mb-3 mt-1">Our Case Studies</h1>
        <p className="mb-4 fs-5 text-secondary">
          Many of the world’s top brands have chosen Integrio to help them design and deliver innovative products. Here are just a few examples of our delighted customers.
        </p>
        {/* Filter Tabs */}
        <div className="case-tabs mb-5">
          {categories.map((cat, i) => (
            <span key={cat} className={`tab-link ${i === 0 ? "active" : ""}`}>
              {i === 0 && <span className="text-danger fs-4">&#8594;</span>} {cat}
            </span>
          ))}
        </div>
        {/* Grid */}
        <div className="row g-4">
          {caseStudies.map((c) => (
            <div className="col-sm-6 col-md-4" key={c.id}>
              <div className="case-img-box position-relative overflow-hidden rounded shadow-sm">
                <img
                  src={c.img}
                  alt={c.title || c.tag}
                  className="w-100 img-fluid"
                  style={{ objectFit: "cover", minHeight: "225px", maxHeight: "225px" }}
                />
                {(c.tag || c.title) && (
                  <div className={`case-overlay`}>
                    <div className="overlay-content">
                      {c.tag && (
                        <span className="case-tag text-uppercase">{c.tag}</span>
                      )}
                      {c.title && (
                        <span className="case-title fw-bold">{c.title}</span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* Bottom Hero / Banner */}
      <section className="clients-banner py-5 my-5 text-center d-flex flex-column align-items-center justify-content-center">
        <h1 className="display-4 fw-bold mb-4 text-light">
          Focus on Your Business
        </h1>
        <h4 className="mb-4 text-light">We Take Care of Your Technology</h4>
        <button className="btn btn-primary btn-lg mb-3"><Link to="/contact" className="nav-link">Contact Us</Link></button>
      </section>
    </div>
  );
}

export default Clients;
