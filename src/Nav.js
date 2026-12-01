import React, { useState, useEffect } from "react";
import "./nav.css";
// import { Link } from 'react-router';
function Nav() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {loading && (
        <div className="loader">
          <div className="loader-logo">
            <svg viewBox="0 0 100 100">
              <path
                d="M50 5 L90 27 L90 73 L50 95 L10 73 L10 27 Z"
                className="hexagon"
              />
            </svg>
            <span>S</span>
          </div>
        </div>
      )}
      <div className={`portfolio ${loading ? "hidden" : "show"}`}>
        <nav>
          <div className="hexagon-icon">

            <div className="hexagon-layer shadow-layer"></div>
            <div className="hexagon-layer main-layer">
              <div className="letter">S</div>
            </div>

          </div>

          <ol className="nav-links">
            <li className="nav-item">
              <a href='#about'>About</a>

            </li>

            <li className="nav-item">

              <a href='#experience'> Experience</a>
            </li>
            <li className="nav-item">
              <a href="#work">Work</a>
            </li>
            <li className="nav-item">
              <a href='#contact'>Contact</a>
            </li>
          </ol>
          <div className="hexagon-btn">
            <div className="hexagon-layers shadow-layers"></div>
            <div className="hexagon-layers main-layers">

              <a href="https://documentcloud.adobe.com/gsuiteintegration/index.html?state=%7B%22ids%22%3A%5B%221YDigKaFKaCX1JfKnjDuhdbF5BywMGKm1%22%5D%2C%22action%22%3A%22open%22%2C%22userId%22%3A%22109663290486647278900%22%2C%22resourceKeys%22%3A%7B%7D%7D&x_api_client_id=gsuiteMarketplace" class="letters">Resume</a>
            </div>

          </div>




        </nav>
      </div>
      <section className="name">
        <div>
          <h1> Hi, my name is </h1>
        </div>
        <h2>Shivansh Shrivastava.</h2>
        <h3>I build things for the web.</h3>
        <div className="para">
          <span>
            I’m a software engineer specializing in building (and occasionally designing) exceptional digital experiences. Currently, I’m focused on building accessible, human-centered products at <a className="up">Upstatement</a>
          </span>
        </div>
        <div className="hexagon-btn2">
          <div className="hexagon-layers shadow-layers"></div>
          <div className="hexagon-layers main-layers">

            <a href="#resume" className="letters">Check out my course !</a>
          </div>

        </div>
        <aside className="social-bar">
          <a href="https://github.com/shivanshshrivastava934" target="_blank" aria-label="GitHub" className="social-link">
            <svg viewBox="0 0 24 24" className="social-icon" ><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
          </a>
          <a href="#" target="_blank" aria-label="Instagram" className="social-link" >
            <svg viewBox="0 0 24 24" className="social-icon"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </a>
          <a href="#" target="_blank" aria-label="Twitter" className="social-link">
            <svg viewBox="0 0 24 24" className="social-icon"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
          </a>
          <a href="#" target="_blank" aria-label="LinkedIn" className="social-link">
            <svg viewBox="0 0 24 24" className="social-icon"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
          <a href="#" target="_blank" aria-label="CodePen" className="social-link">
            <svg viewBox="0 0 24 24" className="social-icon"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"></polygon><line x1="12" y1="22" x2="12" y2="15.5"></line><polyline points="22 8.5 12 15.5 2 8.5"></polyline><polyline points="2 15.5 12 8.5 22 15.5"></polyline><line x1="12" y1="2" x2="12" y2="8.5"></line></svg>
          </a>
        </aside>
        <div >
          <aside className="email-bar">

            <a href="mailto:
shivanshshrivastava934
" className="email-link">
              shrivastava0017@gmail.com
            </a>


          </aside>
        </div>

      </section>


    </>
  )
}

export default Nav;