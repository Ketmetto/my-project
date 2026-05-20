import React from 'react';

export default function Footer() {
  return (
    <footer style={{ background: '#0f172a', color: '#94a3b8', padding: '30px 0', textAlign: 'center' }}>
      <div className="container">
        <p className="mb-1 fw-semibold" style={{ color: '#6366f1' }}>✅ TaskFlow</p>
        <p className="mb-0" style={{ fontSize: '0.85rem' }}>
          © {new Date().getFullYear()} TaskFlow App. Built with React & Bootstrap.
        </p>
      </div>
    </footer>
  );
}