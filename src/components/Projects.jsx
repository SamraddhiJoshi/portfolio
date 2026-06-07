import React, { useState } from 'react';
import './Projects.css';

// ── EDIT: add your projects here ───────────────────────────────────────────
const PROJECTS = [
  {
    title: 'Smart Parking System',
    description: 'A web-based solution for real-time parking slot monitoring, booking, and efficient parking management.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/SamraddhiJoshi',
    live: null,
    featured: true,
  },
  {
    title: 'Department Management Portal',
    description: 'A role-based web system where Admin, Professor, Student, and Club roles have controlled access to manage and view department data.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/SamraddhiJoshi',
    live: null,
    featured: true,
  },
  {
    title: 'Simon Says Game',
    description: 'An interactive memory-based game where players follow and repeat color sequences of increasing difficulty. Tests focus and memory skills.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/SamraddhiJoshi',
    live: null,
    featured: true,
  },
  {
    title: 'Spotify Clone',
    description: "A front-end clone of Spotify's UI featuring a music player layout, playlist design, and fully responsive interface.",
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/SamraddhiJoshi',
    live: null,
    featured: false,
  },
  {
    title: 'Student Management System',
    description: 'A web app to perform CRUD operations — add, view, update, and delete student records efficiently with a clean interface.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/SamraddhiJoshi',
    live: null,
    featured: false,
  },
  {
    title: 'Personal Portfolio Website',
    description: 'A responsive dark-themed portfolio built with React.js showcasing projects, skills, and contact info.',
    tags: ['React', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/SamraddhiJoshi/portfolio',
    live: null,
    featured: false,
  },
];
// ──────────────────────────────────────────────────────────────────────────

const FILTERS = ['All', 'Featured'];

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const shown = filter === 'Featured'
    ? PROJECTS.filter(p => p.featured)
    : PROJECTS;

  return (
    <section className="projects section" id="projects">
      <div className="section__inner">
        <div className="section__label">03. Projects</div>
        <h2 className="section__title">Things I've built</h2>

        <div className="projects__filters">
          {FILTERS.map(f => (
            <button
              key={f}
              className={`projects__filter ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="projects__grid">
          {shown.map((proj) => (
            <div className="project-card" key={proj.title}>
              {proj.featured && <span className="project-card__badge">Featured</span>}
              <div className="project-card__header">
                <div className="project-card__icon">◈</div>
                <div className="project-card__links">
                  {proj.github && (
                    <a href={proj.github} target="_blank" rel="noreferrer" title="GitHub">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                      </svg>
                    </a>
                  )}
                  {proj.live && (
                    <a href={proj.live} target="_blank" rel="noreferrer" title="Live Demo">
                      ↗
                    </a>
                  )}
                </div>
              </div>
              <h3 className="project-card__title">{proj.title}</h3>
              <p className="project-card__desc">{proj.description}</p>
              <div className="project-card__tags">
                {proj.tags.map(t => (
                  <span key={t} className="project-card__tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
