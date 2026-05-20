import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/features', label: 'Features' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="navbar navbar-expand-lg" style={{ background: '#0f172a', padding: '14px 0' }}>
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4" to="/" style={{ color: '#6366f1' }}>
          ✅ TaskFlow
        </Link>
        <button
          className="navbar-toggler"
          style={{ borderColor: '#6366f1' }}
          onClick={() => setOpen(!open)}
        >
          <span style={{ color: '#6366f1', fontSize: '1.4rem' }}>☰</span>
        </button>
        <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto gap-2">
            {links.map(link => (
              <li className="nav-item" key={link.to}>
                <Link
                  to={link.to}
                  className="nav-link"
                  style={{
                    color: location.pathname === link.to ? '#818cf8' : '#cbd5e1',
                    fontWeight: location.pathname === link.to ? '700' : '400',
                    borderBottom: location.pathname === link.to ? '2px solid #6366f1' : 'none',
                  }}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}