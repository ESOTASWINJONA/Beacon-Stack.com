import React, { useState } from 'react';
import './About.css';

const beliefs = [
  {
    title: 'Our Vision',
    img: 'https://cdn.pixabay.com/photo/2016/12/06/18/27/arrow-1889124_1280.jpg',
    text: 'To empower organizations worldwide to innovate and grow through tailored digital solutions, helping them excel in an ever-changing business environment.'
  },
  {
    title: 'Our Mission',
    img: 'https://cdn.pixabay.com/photo/2017/01/10/19/05/target-1979046_1280.png',
    text: 'Our mission is to deliver robust, scalable, and user-centric software services that bridge people, processes, and business opportunities for lasting impact.'
  },
  {
    title: 'Our Goals',
    img: 'https://cdn.pixabay.com/photo/2017/05/10/03/27/achievement-2300160_1280.jpg',
    text: 'To continually enhance our technological expertise, forging new partnerships and exceeding service expectations through quality-driven innovation and strategic vision.'
  },
  {
    title: 'Our Values',
    img: 'https://cdn.pixabay.com/photo/2020/03/05/14/56/gear-4902148_1280.jpg',
    text: 'Integrity, collaboration, and continuous learning are the core values at RigelSoft. We believe in transparent partnership and a passion for solving the toughest business challenges.'
  }
];

function About() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <div className="about-page pb-5">
      {/* Introduction */}
      <section className="about-header container py-5">
        <span className="text-primary fw-bold">ABOUT US</span>
        <h1 className="display-4 fw-bold mt-2 mb-4">Innovating with a Digital Mindset</h1>
        <div className="row align-items-center">
          <div className="col-lg-7">
            <p>
              We are a software development services company with thought leadership in engineering digital solutions. We enable your enterprise to be more engaging, insightful, predictive, and efficient by adopting the technology advancements of the digital revolution and by supporting you from ideation to launch and beyond. Our experience spans 14 years, delivering software solutions for leading enterprises in the finance, healthcare, insurance, and technology sectors.
            </p>
            <p>
              Our core competency is software product and platform engineering, with the ability to solve the most difficult technical challenges for both B2B and B2C clients. With our heritage of software engineering capabilities, we believe we are well-positioned to be part of your strategic digital transformation journey.
            </p>
          </div>
          <div className="col-lg-5 text-center about-header-images">
            <img
              src="https://images.pexels.com/photos/210661/pexels-photo-210661.jpeg?auto=compress&w=320"
              alt="Writing"
              className="img-fluid rounded about-img-header"
            />
            <img
              src="https://images.pexels.com/photos/716398/pexels-photo-716398.jpeg?auto=compress&w=220"
              alt="Lightbulb"
              className="img-fluid rounded about-img-bulb"
            />
          </div>
        </div>
      </section>

      {/* Vision & Values */}
      <section className="about-beliefs-section py-5">
        <div className="container text-center">
          <span className="text-primary fw-bold">OUR VISION & VALUES</span>
          <h2 className="fw-bold mt-2 mb-3">In What We Believe</h2>
          <p className="mb-4 fs-5">
            Rigelsoft partners with businesses across every major industry to make amazing products and connect the dots between people, products, and business opportunities.
          </p>
          <div className="row justify-content-center g-4">
            {beliefs.map((belief, idx) => (
              <div key={belief.title} className="col-12 col-sm-6 col-lg-3">
                <div
                  className="about-belief-card position-relative overflow-hidden rounded bg-white shadow-sm text-center"
                >
                  <img src={belief.img}
                      alt={belief.title}
                      className="w-100 img-fluid"
                      style={{minHeight: 180, maxHeight: 180, objectFit: 'cover'}}
                  />
                  <div
                    className="about-belief-label d-flex align-items-center justify-content-center"
                    onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                    role="button"
                    tabIndex={0}
                  >
                    <span className="fw-bold fs-4">{belief.title}</span>
                  </div>
                  {openIdx === idx && (
                    <div className="about-belief-details px-3 py-3 d-flex align-items-center justify-content-center">
                      <p className="mb-0">{belief.text}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
