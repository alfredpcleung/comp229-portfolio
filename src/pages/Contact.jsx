/**
 * COMP229 – Web Application Development
 * Assignment 1 – Portfolio Site
 * Author: Alfred Leung (Student ID: 301501936)
 * File: Contact.jsx
 * Description: Contact page with personal info card and interactive form that logs input and redirects home.
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Contact() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    contactNumber: '',
    email: '',
    message: ''
  });
  const navigate = useNavigate();

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    console.log('Contact submission:', form);
    navigate('/'); // redirect to Home
  };

  return (
    <section style={{ background: '#f9f9f9', padding: '3rem 1rem' }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Contact</h2>

        {/* Contact Info Card */}
        <div
          style={{
            background: 'white',
            border: '1px solid #eee',
            borderRadius: '8px',
            padding: '1.5rem',
            marginBottom: '2rem',
            textAlign: 'center',
            boxShadow: '0 2px 6px rgba(0,0,0,0.05)'
          }}
        >
          <p><strong>Name:</strong> Alfred Leung</p>
          <p><strong>Email:</strong> <a href="mailto:pleung65@my.centennialcollege.ca">pleung65@my.centennialcollege.ca</a></p>
          <p><strong>Phone:</strong> 437-299-0668</p>
          <p><strong>Location:</strong> Scarborough, ON</p>
          <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/pok-chi-leung-a0042b18" target="_blank" rel="noreferrer">View Profile</a></p>
        </div>

        {/* Contact Form Card */}
        <div
          style={{
            background: 'white',
            border: '1px solid #eee',
            borderRadius: '8px',
            padding: '2rem',
            boxShadow: '0 2px 6px rgba(0,0,0,0.05)'
          }}
        >
          <form onSubmit={onSubmit} style={{ display: 'grid', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <input
                name="firstName"
                placeholder="First Name"
                value={form.firstName}
                onChange={onChange}
                required
                style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
              />
              <input
                name="lastName"
                placeholder="Last Name"
                value={form.lastName}
                onChange={onChange}
                required
                style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <input
                name="contactNumber"
                placeholder="Contact Number"
                value={form.contactNumber}
                onChange={onChange}
                style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={onChange}
                required
                style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
              />
            </div>
            <textarea
              name="message"
              placeholder="Your message..."
              rows="4"
              value={form.message}
              onChange={onChange}
              style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />
            <button
              type="submit"
              style={{
                background: '#0d6efd',
                color: 'white',
                border: 0,
                padding: '0.75rem 1.5rem',
                borderRadius: '6px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Send & Return Home
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}