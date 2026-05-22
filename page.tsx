
"use client";

import Image from "next/image";

export default function Home() {
  return (
    <div className="main-container">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo-section">
          <img src="https://tse2.mm.bing.net/th/id/OIP.mxatiYqkJM6nAePJa-OqqwHaE8?pid=Api&h=220&P=0" alt="logo" className="logo" />
          <h2>AI Solutions</h2>
        </div>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">Services</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">

        <div className="left-content">
          <h1>
            AI Powered <span>Digital Solutions</span>
          </h1>

          <p>
            We provide AI Solutions, Software Development,
            and Digital Marketing services to grow your business.
          </p>

          <button className="hero-btn">
            Get Started
          </button>
        </div>

        <div className="right-content">
          <img
            src="https://tse2.mm.bing.net/th/id/OIP.mxatiYqkJM6nAePJa-OqqwHaE8?pid=Api&h=220&P=0"
            alt="AI Solutions"
            className="hero-image"
          />
        </div>

      </section>

      {/* Services */}
      <section className="services">

        <h2>Our Services</h2>

        <div className="service-cards">

          <div className="card">
            <h3>AI Solutions</h3>
            <p>
              Smart AI automation and machine learning solutions.
            </p>
          </div>

          <div className="card">
            <h3>Software Development</h3>
            <p>
              Modern web and mobile application development.
            </p>
          </div>

          <div className="card">
            <h3>Digital Marketing</h3>
            <p>
              SEO, social media marketing, and branding solutions.
            </p>
          </div>

        </div>

      </section>

      {/* Contact */}
      <section className="contact-section">

        <h2>Contact Us</h2>

        <form className="contact-form">

          <input type="text" placeholder="Enter Name" />

          <input type="email" placeholder="Enter Email" />

          <textarea placeholder="Enter Message"></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </section>

    </div>
  );
}