/**
 * COMP229 – Web Application Development
 * Assignment 1 – Portfolio Site
 * Author: Alfred Leung (Student ID: 301501936)
 * File: Projects.jsx
 * Description: Projects page showcasing three portfolio projects with images, roles, and outcomes.
 */

const projects = [
  {
    title: 'Class Schedule Calendar',
    image: '/classScheduleCalendar.jpeg',
    role: 'Frontend Developer (HTML, CSS, JavaScript)',
    outcome: 'Built an interactive calendar that generates a personalized class schedule for any month.'
  },
  {
    title: 'Programming Language Popularity Analyzer',
    image: '/popularityAnalyzer.jpeg',
    role: 'Frontend Developer (HTML, CSS, JavaScript)',
    outcome: 'Created a CSV data uploader and visualization tool to analyze and display programming language trends.'
  },
  {
    title: 'My Water Sports Adventures',
    image: '/waterSports.jpeg',
    role: 'Frontend Developer (HTML, CSS, JavaScript)',
    outcome: 'Designed an interactive photo slideshow capturing the thrill of aquatic adventures.'
  }
];

export default function Projects() {
  return (
    <section style={{ background: '#f9f9f9', padding: '3rem 1rem' }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Selected Projects</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '2rem'
          }}
        >
          {projects.map(p => (
            <article
              key={p.title}
              style={{
                background: 'white',
                border: '1px solid #eee',
                borderRadius: '8px',
                padding: '1rem',
                textAlign: 'center',
                boxShadow: '0 2px 6px rgba(0,0,0,0.05)'
              }}
            >
              <img
                src={p.image}
                alt={p.title}
                style={{ width: '100%', borderRadius: '6px', marginBottom: '1rem' }}
              />
              <h3 style={{ marginBottom: '0.5rem' }}>{p.title}</h3>
              <p style={{ marginBottom: '0.25rem' }}><strong>Role:</strong> {p.role}</p>
              <p><strong>Outcome:</strong> {p.outcome}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}