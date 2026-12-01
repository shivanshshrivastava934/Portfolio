import React from 'react';
import './about.css';
import shibu from "./image/WhatsApp Image 2026-10-20 at 11.09.23 AM.jpeg";

const About = () => {
  return (

    <section id="about" className="about-section">


      <h2 className="numbered-heading">
        <span className="section-num">01.</span> About Me
      </h2>

      <div className="about-inner">

        <div className="about-text">
          <p>
            Hello! My name is Shivansh and I enjoy creating things that live on the internet.
            My interest in web development started back in 2024 when I decided to try editing
            custom Tumblr themes — turns out hacking together a custom reblog button taught me
            a lot about HTML & CSS!
          </p>
          <br />
          <p>
            Fast-forward to today, and I’ve had the privilege of working at <a className="up"> an advertising agency,</a>
            <a className="up">  a start-up, a huge corporation,</a> <a className="up"> and a student-led design studio</a>.My main focus these days is building accessible, inclusive products and digital experiences at <a className="up">Upstatement </a> for a variety of clients.
          </p>
          <p>
            I also recently <a className="up"> launched a course </a> that covers everything you need to build a web app with the Spotify API using Node & React.
          </p>
          <p>Here are a few technologies I’ve been working with recently:</p>
          <div class="tech-container">
            <ul class="tech-list">
              <li>JavaScript (ES6+)</li>
              <li>React</li>
              <li>Html</li>
            </ul>
            <ul class="tech-list">
              <li>Css</li>
              <li>Tailwind Css</li>
              <li>WordPress</li>
            </ul>
          </div>
        </div>


        <div className="about-pic">
          <div className="wrapper">
            <img
              src={shibu}
              alt="Profile"
              className="img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
