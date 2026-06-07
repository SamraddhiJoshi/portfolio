import React, { useState } from 'react';
import './Experience.css';

// ── EDIT: your experience (most recent first) ──────────────────────────────
const EXPERIENCE = [
  {
    role: 'Your Job Title',
    company: 'Company Name',
    period: 'Month Year – Present',
    type: 'Full-time',
    points: [
      'Describe your key responsibility or achievement here.',
      'Another accomplishment — use numbers if possible (e.g. improved performance by 30%).',
      'A third point about what you worked on or built.',
    ],
  },
  {
    role: 'Previous Role',
    company: 'Previous Company',
    period: 'Month Year – Month Year',
    type: 'Internship',
    points: [
      'What you learned and contributed.',
      'Any notable project or feature you shipped.',
    ],
  },
];

// ── EDIT: your education ───────────────────────────────────────────────────
const EDUCATION = [
  {
    degree: 'B.Tech / B.E. in Computer Science',
    school: 'Your College / University Name',
    period: '20XX – 20XX',
    detail: 'CGPA: X.X / 10',
  },
];
// ──────────────────────────────────────────────────────────────────────────

const TABS = ['Experience', 'Education'];

export default function Experience() {
  const [tab, setTab] = useState('Experience');

  return (
    <section className="experience section" id="experience">
      <div className="section__inner">
        <div className="section__label">04. Experience</div>
        <h2 className="section__title">Where I've worked</h2>

        <div className="exp__tabs">
          {TABS.map(t => (
            <button
              key={t}
              className={`exp__tab ${tab === t ? 'active' : ''}`}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === 'Experience' && (
          <div className="exp__list">
            {EXPERIENCE.map((e, i) => (
              <div className="exp__item" key={i}>
                <div className="exp__dot" />
                <div className="exp__content">
                  <div className="exp__header">
                    <div>
                      <h3 className="exp__role">{e.role}</h3>
                      <p className="exp__company">{e.company}</p>
                    </div>
                    <div className="exp__right">
                      <span className="exp__period">{e.period}</span>
                      <span className="exp__type">{e.type}</span>
                    </div>
                  </div>
                  <ul className="exp__points">
                    {e.points.map((pt, j) => (
                      <li key={j}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'Education' && (
          <div className="exp__list">
            {EDUCATION.map((ed, i) => (
              <div className="exp__item" key={i}>
                <div className="exp__dot" />
                <div className="exp__content">
                  <div className="exp__header">
                    <div>
                      <h3 className="exp__role">{ed.degree}</h3>
                      <p className="exp__company">{ed.school}</p>
                    </div>
                    <div className="exp__right">
                      <span className="exp__period">{ed.period}</span>
                    </div>
                  </div>
                  {ed.detail && <p className="exp__detail">{ed.detail}</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
