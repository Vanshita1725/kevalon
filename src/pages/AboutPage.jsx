import React from "react";
import { Link } from "react-router-dom";
import aboutImage from "../Images/2f16b11a605f0ad4cf5af255dc390cbe473aed7d.jpg";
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

      <section className="about-highlights">
        <div className="about-highlights__inner">
          <p className="about-highlights__eyebrow">Why clients choose us</p>
          <h2 className="about-highlights__heading">Trusted expertise, modern digital delivery</h2>
          <p className="about-highlights__desc">
            We combine a strong product mindset with technical excellence to deliver services that solve real business problems and accelerate growth.
          </p>

          <div className="about-highlight-grid">
            <article className="about-card">
              <h3 className="about-card__title">Product-first development</h3>
              <p className="about-card__text">
                We build software with clear business value, blending UI/UX, architecture, and engineering to deliver products users love.
              </p>
            </article>
            <article className="about-card">
              <h3 className="about-card__title">Reliable execution</h3>
              <p className="about-card__text">
                Our team follows modern workflows, quality practices, and responsive support to keep projects on schedule.
              </p>
            </article>
            <article className="about-card">
              <h3 className="about-card__title">Scalable solutions</h3>
              <p className="about-card__text">
                Whether launching a new app or strengthening an existing system, we create scalable software built to grow with your business.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
