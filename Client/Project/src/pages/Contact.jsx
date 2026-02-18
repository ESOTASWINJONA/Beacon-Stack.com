import { useState } from "react";
import './Contact.css';
import api from '../api/api';

const offices = [
  {
    title: "ASIA Headquarter",
    address: "22 Sin Ming Lane, #06-76, Midview City, Singapore - 573 969.",
    email: "contactus@rigelsoft.com",
    phone: "+91-95005 95500"
  },
  {
    title: "India (Coimbatore Office)",
    address: "FP-114, 1st Floor, 1st Block, Jain Cambrae East, Avinashi Road, Peelamedu, Coimbatore, Tamil Nadu - 641004."
  }
];

const socialLinks = [
  { name: 'Facebook', icon: 'facebook', url: 'https://facebook.com' },
  { name: 'Instagram', icon: 'instagram', url: 'https://instagram.com' },
  { name: 'YouTube', icon: 'youtube', url: 'https://youtube.com' },
  { name: 'LinkedIn', icon: 'linkedin', url: 'https://linkedin.com' },
  { name: 'Twitter', icon: 'twitter-x', url: 'https://twitter.com' }
];

function Contact() {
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
    <div className="contactus-scroll-page">
      {/* Hero / Title */}
      <section className="contactus-hero d-flex flex-column align-items-center justify-content-center text-center">
        <h1 className="fw-bold display-4 text-light mb-2">Contact Us</h1>
        <p className="fs-5 text-light">
          We’d love to hear from you—reach out, ask a question, or just say hello!
        </p>
      </section>

      {/* Main content section */}
      <section className="container py-5">
        <div className="row g-5">
          {/* Contact Form */}
          <div className="col-lg-6">
            <h3 className="fw-bold mb-4">Send Us a Message</h3>
            <form className="d-flex flex-column gap-3" onSubmit={handleSubmit}>
              <input type="text" className="form-control" placeholder="Name *" value={username} onChange={(e) => setUsername(e.target.value)} />
              <input type="email" className="form-control" placeholder="Email *" value={email} onChange={(e) => setEmail(e.target.value)} />
              <textarea className="form-control" placeholder="Message..." rows={5} value={message} onChange={(e) => setMessage(e.target.value)} />
              <button className="btn btn-primary btn-lg mt-2 w-50" type="submit">Send Message</button>
            </form>
            <div className="mt-5">
              <h5 className="fw-bold mb-2">Connect With Us</h5>
              <div className="contactus-social d-flex gap-3">
                {socialLinks.map(link => (
                  <a
                    key={link.name}
                    className={`contactus-social-icon bi bi-${link.icon}`}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.name}
                    title={link.name}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="col-lg-6 d-flex flex-column align-items-lg-start align-items-center">
            <div className="contactus-info bg-white shadow-sm rounded p-4 w-100 mb-4">
              <h5 className="fw-bold mb-3">Contact Information</h5>
              {offices.map((office, idx) => (
                <div key={office.title} className="mb-3">
                  <span className="fw-bolder text-primary">{office.title}</span>
                  <div className="mb-1">{office.address}</div>
                  {office.email &&
                    <>
                      <span className="fw-semibold">Email: </span>
                      <a className="contactus-link" href={`mailto:${office.email}`}>{office.email}</a><br />
                    </>
                  }
                  {office.phone &&
                    <>
                      <span className="fw-semibold">Phone: </span>
                      <a className="contactus-link" href={`tel:${office.phone}`}>{office.phone}</a>
                    </>
                  }
                </div>
              ))}
            </div>
            {/* Optionally, add a map or banner image here */}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
