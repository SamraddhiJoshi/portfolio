import React from "react";
import "./Skills.css";

// ── EDIT: your skills grouped by category ──────────────────────────────────
const SKILL_CATEGORIES = [
  {
    label: "Programming Languages",
    skills: ["C", "C++", "JavaScript", "OOP"],
  },
  {
    label: "Frontend",
    skills: [
      "HTML5",
      "CSS3",
      "Responsive Web Design",
      "React.js",
    ],
  },
  {
    label: "Backend Development",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
    ],
  },
  {
    label: "Databases",
    skills: [
      "MongoDB",
      "MySQL",
      "SQL",
    ],
  },
  {
    label: "Tools & Platforms",
    skills: ["Git", "GitHub", "VS Code", "Canva","Postman"],
  },
  {
    label: "Core Computer Science",
    skills: ["Object-Oriented Programming (OOP)", "DBMS", "Data Structures & Algorithms", "Computer Networks","Operating System"],
  },
  {
    label: "Certifications",
    skills: [
      "NPTEL – Database Management Systems",
      "Cisco AICTE Virtual Internship 2024",
      "Infosys Springboard – MongoDB",
      "Infosys Springboard – Express.js",
      "Infosys Springboard – React.js",
      "Infosys Springboard – Node.js",
      "Postman API Fundamentals Student Expert",
    ],
  },
  {
    label: "Achievements",
    skills: [
      "3rd Position – DBMS Project Exhibition 2025",
      "Finalist – All India Women Tech Hackathon 2025",
      "SIH 2025 Qualified – Smart India Hackathon",
      "MERN Stack Developer – Building Full-Stack Web Applications"
    ],
  }
];
// ──────────────────────────────────────────────────────────────────────────

export default function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="section__inner">
        <div className="section__label">02. Skills</div>
        <h2 className="section__title">What I work with</h2>

        <div className="skills__grid">
          {SKILL_CATEGORIES.map((cat) => (
            <div className="skills__category" key={cat.label}>
              <p className="skills__cat-label">{cat.label}</p>
              <div className="skills__tags">
                {cat.skills.map((s) => (
                  <span className="skills__tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
