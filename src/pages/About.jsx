/**
 * COMP229 – Web Application Development
 * Assignment 1 – Portfolio Site
 * Author: Alfred Leung (Student ID: 301501936)
 * File: About.jsx
 * Description: About Me page with profile photo, bio, and resume download link.
 */

export default function About() {
  return (
    <section style={{ background: '#f9f9f9', padding: '3rem 1rem' }}>
      <div
        style={{
          maxWidth: 960,
          margin: '0 auto',
          display: 'grid',
          gap: '2rem',
          gridTemplateColumns: '1fr 2fr',
          alignItems: 'center'
        }}
      >
        {/* Left column: Photo */}
        <div style={{ textAlign: 'center' }}>
          <img
            src="/photo.jpg"
            alt="Alfred Leung"
            style={{
              width: '220px',
              height: '220px',
              objectFit: 'cover',
              borderRadius: '50%',
              border: '4px solid #eee'
            }}
          />
        </div>

        {/* Right column: Bio + Resume */}
        <div
          style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '8px',
            border: '1px solid #eee'
          }}
        >
          <h2 style={{ marginBottom: '1rem' }}>About Me</h2>
          <p style={{ marginBottom: '1rem' }}>
            I’m <strong>Alfred Leung</strong>, a web developer passionate about building
            clean, reliable, and user‑friendly applications. With experience in
            React, Express.js, SQL, and data visualization, I enjoy solving
            problems through structured, maintainable code.
          </p>
          <p style={{ marginBottom: '1rem' }}>
            My background also includes database design, API integration, and
            automation. I value professionalism, clarity, and continuous
            improvement in every project I take on.
          </p>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-block',
              marginTop: '1rem',
              background: '#0d6efd',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: '600'
            }}
          >
            View My Resume
          </a>
        </div>
      </div>
    </section>
  );
}