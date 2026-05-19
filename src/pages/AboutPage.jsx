import React from "react";
import { Link } from "react-router-dom";
import aboutImage from "../Images/a56b665d0645c5d0a1447ad8550a1be71e46c184.jpg";
import "./AboutPage.css";

const AboutPage = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div
         className="about-hero__container">
          <div className="about-hero__top">
            <span className="about-hero__badge">
              <span className="about-hero__badge-dot"></span>
              A partner committed to your success
            </span>
            <h2 className="about-hero__section-title">Why Choose Kevalon Technology</h2>
            <p className="about-hero__subtitle">
              Trusted IT partner for startups and enterprises across Ahmedabad, Gujarat, and India.
            </p>
          </div>

          <div className="about-hero__inner">
            <div className="about-hero__visual">
              <div className="about-hero__card">
                <img src={aboutImage} alt="Team collaborating on a project" />
              </div>
            </div>

            <div className="about-hero__content">
              <h1 className="about-hero__title">We Always Make The Best</h1>
              <p className="about-hero__text">
                At Kevalon Technology, we transform ideas into powerful technology experiences through smart design and development.
              </p>
              <div className="about-hero__buttons">
                <Link to="/contact" className="about-btn about-btn--primary">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-stats">
        <div className="about-stats__inner">
          <h6 className="stats-heading fw-bold my-4">Our Latest Stats</h6>
          
          <div className="about-stats__grid">
            <article className="stat-item align-items-center p-3 rounded-3 shadow-sm">
              <div className="d-flex align-items-center mb-2">
                <i className="bi bi-calendar3 stat-icon me-3"></i>
                <h6 className="stat-title fw-bold mb-1">Years in Business</h6>
              </div>
              <div>
                <p className="stat-desc mb-0"><span className="status-numbers ps-2 pe-3">2+</span> Trusted experience</p>
              </div>
            </article>
            <article className="stat-item align-items-center p-3 rounded-3 shadow-sm">
              <div className="d-flex align-items-center mb-2">
                <i className="bi bi-people-fill stat-icon me-3"></i>
                <h6 className="stat-title fw-bold mb-1">Dedicated Experts</h6>
              </div>
              <div>
                <p className="stat-desc mb-0"><span className="status-numbers ps-2 pe-3">20+</span> Skilled professionals</p>
              </div>
            </article>
            <article className="stat-item align-items-center p-3 rounded-3 shadow-sm">
              <div className="d-flex align-items-center mb-2">
                <i className="bi bi-file-earmark-text stat-icon me-3"></i>
                <h6 className="stat-title fw-bold mb-1">Projects Delivered</h6>
              </div>
              <div>
                <p className="stat-desc mb-0"><span className="status-numbers ps-2 pe-3">15+</span> Across industries</p>
              </div>
            </article>
            <article className="stat-item align-items-center p-3 rounded-3 shadow-sm">
              <div className="d-flex align-items-center mb-2">
                <i className="bi bi-globe2 stat-icon me-3"></i>
                <h6 className="stat-title fw-bold mb-1">Global Clients</h6>
              </div>
              <div>
                <p className="stat-desc mb-0"><span className="status-numbers ps-2 pe-3">5+</span> Long-term partnerships</p>
              </div>
            </article>
          </div>

          <div className="about-stats__hero">
            <h2>We Are Always Ready To Build Your Perfect Solution</h2>
            <div className="about-stats__services">
              <span>Web Development</span>
              <span>Mobile Apps</span>
              <span>Custom Software</span>
              <span>SEO Services</span>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="about-values__inner">
          <article className="about-value-card">
            <div className="about-value-card__icon">
              <i className="bi bi-bullseye"></i>
            </div>
            <h3>Our Mission</h3>
            <p>
              At Kevalon Technology, our mission is to empower businesses with innovative,
              secure, and user-focused digital solutions. We build scalable experiences that
              help startups and enterprises grow with confidence.
            </p>
          </article>

          <article className="about-value-card">
            <div className="about-value-card__icon">
              <img src="" alt="" />
            </div>
            <h3>Our Vision</h3>
            <p>
              We aim to become a trusted digital partner across Ahmedabad and beyond,
              delivering meaningful technology solutions that simplify operations and drive
              long-term growth.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
