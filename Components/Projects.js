import React from 'react';

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>
      <div className="project-list">

        <div className="project">
          <h3>E-Commerce Case Study</h3>
          <p>
            A full-featured e-commerce website built using React for the frontend. 
            This project demonstrates product management, cart functionality, and modern UI design.
          </p>
          <a
            href="https://github.com/R9jin/CCS112_Case-Study_E-Commerce_G10.git"
            target="_blank"
            rel="noopener noreferrer"
          >
            🔗 View Code on GitHub
          </a>
        </div>

      </div>
    </section>
  );
};

export default Projects;
