
import React, { useState } from "react";
import "./exp.css";

const jobs = [
  {
    company: "Upstatement",
    role: "Lead Engineer",
    date: "May 2018 – Present",
    description: [
      "Deliver high-quality, robust production code for a diverse array of projects for clients including Harvard Business School, Everytown for Gun Safety, Pratt Institute, Koala Health, Vanderbilt University, The 19th News, and more",
      "Work alongside creative directors to lead the research, development, and architecture of technical solutions to fulfill business requirements",
      "Collaborate with designers, project managers, and other engineers to transform creative concepts into production realities for clients and stakeholders",
      "Provide leadership within engineering department through close collaboration, knowledge shares, and mentorship"
    ]
  },
  {
    company: "Apple",
    role: "Software Engineer",
    date: "Jan 2017 – Apr 2018",
    description: [
      "Developed responsive web applications.",
      "Collaborated with designers and engineers.",
      "Improved application performance."
    ]
  },
  {
    company: "Scout Studio",
    role: "Frontend Developer",
    date: "Jun 2016 – Dec 2016",
    description: [
      "Built websites using React and JavaScript.",
      "Created responsive user interfaces.",
      "Worked with designers on frontend projects."
    ]
  },
  {
    company: "Starry",
    role: "Web Developer",
    date: "Jan 2016 – May 2016",
    description: [
      "Developed interactive websites.",
      "Created reusable components.",
      "Optimized website performance."
    ]
  },
  {
    company: "MullenLowe",
    role: "Junior Developer",
    date: "Jun 2015 – Dec 2015",
    description: [
      "Developed responsive landing pages.",
      "Worked with HTML, CSS and JavaScript.",
      "Maintained existing websites."
    ]
  }
];

function Experience() {
  const [activeTab, setActiveTab] = useState(0);

  const activeJob = jobs[activeTab];

  return (
    <section id="experience">

      <div className="experience-heading">
        <span>02.</span>
        <h2>Where I’ve Worked</h2>
        <div className="heading-line"></div>
      </div>

      <div className="experience-container">

        <div className="company-tabs">
          {jobs.map((job, index) => (
            <button
              key={job.company}
              className={`company-tab ${activeTab === index ? "active" : ""
                }`}
              onClick={() => setActiveTab(index)}
            >
              {job.company}
            </button>
          ))}
        </div>

        <div className="job-details" key={activeTab}>

          <h3>
            {activeJob.role}
            <span> @ {activeJob.company}</span>
          </h3>

          <p className="job-date">{activeJob.date}</p>

          <ul className="job-description">
            {activeJob.description.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

        </div>

      </div>
    </section>
  );
}

export default Experience;
