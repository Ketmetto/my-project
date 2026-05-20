import React from 'react';

export default function About() {
  const team = [
    { name: 'Alex Johnson', role: 'Frontend Developer', emoji: '👨‍💻' },
    { name: 'Sara Ahmed', role: 'UI/UX Designer', emoji: '🎨' },
    { name: 'Mark Lee', role: 'Project Manager', emoji: '📋' },
  ];

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="section-title">About <span style={{ color: '#6366f1' }}>TaskFlow</span></h1>
        <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
          TaskFlow was built to help students and professionals manage their daily work without the stress of forgetting important tasks.
        </p>
      </div>

      <div className="row g-4 mb-5">
        <div className="col-md-6">
          <div className="card p-4 h-100">
            <h4 style={{ color: '#6366f1' }}>🎯 Our Mission</h4>
            <p className="text-muted">To provide a simple, fast, and beautiful task management experience that keeps users in flow — not fighting their tools.</p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card p-4 h-100">
            <h4 style={{ color: '#6366f1' }}>💡 Our Vision</h4>
            <p className="text-muted">A world where everyone completes their goals on time, with less stress and more clarity about what matters most.</p>
          </div>
        </div>
      </div>

      <h2 className="section-title text-center mb-4">Meet the Team</h2>
      <div className="row g-4 justify-content-center">
        {team.map((member, i) => (
          <div className="col-sm-6 col-md-4" key={i}>
            <div className="card p-4 text-center">
              <div style={{ fontSize: '3rem', marginBottom: '12px' }}>{member.emoji}</div>
              <h5 className="fw-bold mb-1">{member.name}</h5>
              <p className="text-muted mb-0">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}