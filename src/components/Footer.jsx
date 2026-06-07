import React from 'react';
import './Footer.css';

// ── EDIT ──
const NAME = 'Samraddhi Joshi';
const YEAR = new Date().getFullYear();
// ─────────

export default function Footer() {
  return (
    <footer className="footer">
      <p>Designed & Built by <span>{NAME}</span> · {YEAR}</p>
    </footer>
  );
}
