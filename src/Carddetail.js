import React, { useState } from 'react';
import Projectcard from './Projectcard';
import './card.css';

const Carddetail = () => {
  const [showAll, setShowAll] = useState(false);

  const projects = [
    {
      title: "Netflix Clone",
      description: "A full-featured Netflix clone that fetches real-time trending movies, TV shows, and ratings using the TMDB API. Includes interactive trailer popups, genre-based filtering, and a responsive layout designed for effortless media discovery.",
      techstack: ["Html", "css", "Js"],
      externalUrl: "/Netflix Clone/index.html"
    },
    {
      title: "  Weather Dashboard",
      description: "  A real-time weather forecasting web app that provides accurate temperature, h",
      techstack: ["Js", "Tailwind CSS", "API "],
      githuburl: "/weather/index.html",
      externalUrl: "/weather/index.html"
    },
    {
      title: "Amazon E-Commerce",
      description: "A responsive e-commerce storefront replicating Amazon's core interface, complete with a navigation bar, search filter, hero banner, and categorized product grids. Designed with clean layouts and smooth hover interactions for a realistic shopping experience.",
      techstack: ["Node", "Express", "Firebase", "Vue"],
      externalUrl: "/Amazon website/index.html"
    },
    {
      title: " React Firebase Blog",
      description: "A real-time blogging application allowing seamless article publishing and live content updates using Firebase Firestore. Built with reusable custom hooks and a minimal interface optimized for readability.",
      techstack: ["Custom Hook", "Firebase/firestore"],
      externalUrl: "http://localhost:3001/"
    },
    {
      title: "React Shopping Cart",
      description: "A dynamic e-commerce shopping cart built with React Context API and the useContext hook for global state management. Supports adding and removing items, adjusting product quantities, and real-time subtotal calculation without prop drilling.",
      techstack: ["React", "Context API", "Js"],
      externalUrl: "http://localhost:3002/"
    },
    {
      title: "Redux TodoList ",
      description: "A lightweight task management application built using React and Redux for predictable global state control. Features quick task creation, completion toggles, and status filters in a minimal, distraction-free interface.",
      techstack: ["React", "Redux Toolkit", "Js", "Css"],
      externalUrl: "http://localhost:3003/"
    }
  ];
  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2 className="sections-title">Other Noteworthy Projects</h2>
        <a href="#" className="archive-link">view the archive</a>
      </header>

      {/* Dynamic Project Grid */}
      <main className="projects-grids">
        {visibleProjects.map((project, index) => (
          <Projectcard key={index} {...project} />
        ))}
      </main>
      {
        projects.length > 3 && (
          <div className="hexagon-btns">
            <div className="hexagon-layerss shadow-layerss"></div>
            <div className="hexagon-layerss main-layerss">

              <a onClick={() => setShowAll(!showAll)} className="letterss">{showAll ? "Show Less" : "Show More"}</a>
            </div>

          </div>

        )
      }



    </div>
  );
};

export default Carddetail;
