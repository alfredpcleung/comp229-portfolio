/**
 * COMP229 – Web Application Development
 * Assignment 1 – Portfolio Site
 * Author: Alfred Leung (Student ID: 301501936)
 * File: Home.jsx
 * Description: Landing page with hero section, mission statement, and highlights with CTAs.
 */

import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section
        style={{
          textAlign: 'center',
          padding: '6rem 1rem',
          background: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)', 
          color: '#222'
        }}
      >
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
          Hi, I’m Alfred Leung
        </h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '2rem', fontWeight: '300', color: '#333' }}>
          Web Developer • Database Designer • Problem Solver
        </p>
        <p style={{ maxWidth: 700, margin: '0 auto 2rem', fontSize: '1.1rem', lineHeight: 1.6 }}>
          I build clean, reliable web applications with React, Express, and SQL.
          My mission is to design solutions that are both functional and elegant.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <Link
            to="/projects"
            style={{
              background: '#0d6efd',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: '600'
            }}
          >
            View My Projects
          </Link>
          <Link
            to="/contact"
            style={{
              border: '2px solid #0d6efd',
              color: '#0d6efd',
              padding: '0.75rem 1.5rem',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: '600'
            }}
          >
            Get in Touch
          </Link>
        </div>
      </section>

      {/* Highlights Section */}
      <section style={{ background: 'white', padding: '3rem 1rem' }}>
        <div
          style={{
            maxWidth: 960,
            margin: '0 auto',
            display: 'grid',
            gap: '2rem',
            gridTemplateColumns: '1fr 1fr 1fr'
          }}
        >
          <div style={{ textAlign: 'center', padding: '1rem', border: '1px solid #eee', borderRadius: '8px', background: '#fafafa' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>💻 Web Development</h3>
            <p>Responsive, accessible, and modern web apps with React and JavaScript.</p>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem', border: '1px solid #eee', borderRadius: '8px', background: '#fafafa' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>🗄️ Database Design</h3>
            <p>Efficient relational schemas and SQL queries for real-world data problems.</p>
          </div>
          <div style={{ textAlign: 'center', padding: '1rem', border: '1px solid #eee', borderRadius: '8px', background: '#fafafa' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>📊 Data Visualization</h3>
            <p>Turning raw data into clear insights with charts, dashboards, and reports.</p>
          </div>
        </div>
      </section>
    </>
  );
}