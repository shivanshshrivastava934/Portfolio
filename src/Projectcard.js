import React from 'react';
import "./style.css";

const Projectcard = ({ title, description, techstack = [], githuburl, externalUrl, extraLinks = [] }) => {
    return (
        <div className="project-cardd">
            <div className="card-top-content">

                <div className="card-icons-row">
                    {/* Folder Icon */}
                    <svg className="folder-icon" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h1.52c.314 0 .62.113.86.317l2.425 2.022a.75.75 0 00.48.161h9.72a2.25 2.25 0 012.25 2.25v6.75a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 9.75A2.25 2.25 0 014.5 7.5h7.52c.314 0 .62.113.86.317l2.425 2.022a.75.75 0 00.48.161h4.72a2.25 2.25 0 012.25 2.25v.75" />
                    </svg>

                    {/* Top Right Icons */}
                    <div className="action-links">
                        {githuburl && (
                            <a href={githuburl} target="_blank" rel="noopener noreferrer" aria-label="GitHub Repo">
                                <svg className="action-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
                                </svg>
                            </a>
                        )}
                        {externalUrl && externalUrl !== "#" && (
                            <a href={externalUrl} target="_blank" rel="noopener noreferrer" aria-label="Project Link">
                                <svg className="action-icon" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V12.75m-4.5-9H21M21 3v7.5M21 3l-9.75 9.75" />
                                </svg>
                            </a>
                        )}
                    </div>
                </div>

                {/* Title Link Fixed with target="_blank" */}
                <a
                    href={externalUrl}
                    target={externalUrl !== "#" ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    className="project-titlle"
                >
                    {title}
                </a>

                <p className="project-descriptioon">{description}</p>

            </div>

            <div className="tech-stack-row">
                {techstack.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                ))}
            </div>
        </div>
    );
};

export default Projectcard;
