/**
 * COMP229 – Web Application Development
 * Assignment 1 – Portfolio Site
 * Author: Alfred Leung (Student ID: 301501936)
 * File: Navbar.jsx
 * Description: Navigation bar with custom logo and links to all portfolio pages.
 */

import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header>
      <nav>
        <img src="/logo.png" alt="Personal logo" />
        <div>
          <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>About</NavLink>
          <NavLink to="/projects" className={({ isActive }) => (isActive ? 'active' : '')}>Projects</NavLink>
          <NavLink to="/services" className={({ isActive }) => (isActive ? 'active' : '')}>Services</NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}>Contact</NavLink>
        </div>
      </nav>
    </header>
  );
}