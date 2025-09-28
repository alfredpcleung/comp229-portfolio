/**
 * COMP229 – Web Application Development
 * Assignment 1 – Portfolio Site
 * Author: Alfred Leung (Student ID: 301501936)
 * File: Services.jsx
 * Description: Services page listing offered skills and expertise in card-style layout.
 */

const services = [
  {
    icon: '💻',
    name: 'Web Development',
    desc: 'Building responsive websites and applications using HTML5, CSS3, JavaScript, and React.'
  },
  {
    icon: '🗄️',
    name: 'Database Design',
    desc: 'Designing and implementing relational databases with Oracle SQL and system architecture fundamentals.'
  },
  {
    icon: '⚙️',
    name: 'Programming & Tools',
    desc: 'Developing solutions in Python and C#, with experience in API integration and automation.'
  },
  {
    icon: '📊',
    name: 'Data Visualization',
    desc: 'Creating dashboards and visual reports using Power BI and custom JavaScript visualizations.'
  },
  {
    icon: '📂',
    name: 'Project Coordination',
    desc: 'Applying leadership and communication skills to manage projects and deliver results on time.'
  }
];

export default function Services() {
  return (
    <section style={{ background: '#f9f9f9', padding: '3rem 1rem' }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Services</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '2rem'
          }}
        >
          {services.map(s => (
            <div
              key={s.name}
              style={{
                background: 'white',
                border: '1px solid #eee',
                borderRadius: '8px',
                padding: '1.5rem',
                textAlign: 'center',
                boxShadow: '0 2px 6px rgba(0,0,0,0.05)'
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{s.icon}</div>
              <h3 style={{ marginBottom: '0.5rem' }}>{s.name}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}