import React, { useEffect, useState } from "react";
import "./Hero.css";

// ── EDIT these values ──────────────────────────────────────────────────────
const NAME = "Samraddhi Joshi";
const ROLES = [
  "Frontend Developer",
  "React Enthusiast",
  "UI/UX Focused Developer",
  "Open Source Contributor",
];
const BIO =
  "I'm a B.Tech Computer Science student at AITR, Indore, and an aspiring MERN Stack Developer. I build responsive and scalable web applications using React.js, Node.js, Express.js, and MongoDB. Passionate about problem-solving and software development, I enjoy turning ideas into clean, user-friendly digital experiences. I was a Finalist at the All India Women Tech Hackathon 2025, qualified for Smart India Hackathon 2025, and secured 3rd Position in the DBMS Project Exhibition Competition at AITR.";
const RESUME_LINK = "#"; // replace with your resume PDF link
const GITHUB_LINK = "https://github.com/SamraddhiJoshi";
const LINKEDIN_LINK = "https://www.linkedin.com/in/samraddhi-joshi-5568532a1";
// ──────────────────────────────────────────────────────────────────────────

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = ROLES[roleIdx];
    let timeout;
    if (!deleting && displayed.length < full.length) {
      timeout = setTimeout(
        () => setDisplayed(full.slice(0, displayed.length + 1)),
        60,
      );
    } else if (!deleting && displayed.length === full.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIdx((roleIdx + 1) % ROLES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx]);

  return (
    <section className="hero" id="about">
      <div className="hero__noise" />
      <div className="hero__inner">
        <div className="hero__tag">Available for opportunities</div>

        <h1 className="hero__name">
          Hi, I'm
          <br />
          <span className="hero__name--accent">{NAME}</span>
        </h1>

        <p className="hero__role">
          {displayed}
          <span className="hero__cursor">|</span>
        </p>

        <p className="hero__bio">{BIO}</p>

        <div className="hero__actions">
          <a
            href={RESUME_LINK}
            className="hero__btn hero__btn--primary"
            target="_blank"
            rel="noreferrer"
          >
            View Resume ↗
          </a>
          <a href="#contact" className="hero__btn hero__btn--outline">
            Get in touch
          </a>
        </div>

        <div className="hero__socials">
          <a
            href={GITHUB_LINK}
            target="_blank"
            rel="noreferrer"
            className="hero__social"
          >
            GitHub
          </a>
          <span className="hero__social-dot">·</span>
          <a
            href={LINKEDIN_LINK}
            target="_blank"
            rel="noreferrer"
            className="hero__social"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="hero__scroll-hint">scroll ↓</div>
    </section>
  );
}
