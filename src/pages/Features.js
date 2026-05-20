import React from 'react';

export default function Features() {
  const features = [
    { icon: '✅', title: 'Add & Delete Tasks', desc: 'Quickly create new tasks or remove completed ones with a single click.' },
    { icon: '🔲', title: 'Check Off Tasks', desc: 'Mark tasks as done and see your progress in real time.' },
    { icon: '📊', title: 'Progress Tracking', desc: 'Always see how many tasks are remaining and how many you\'ve completed.' },
    { icon: '📱', title: 'Responsive Design', desc: 'Works perfectly on desktop, tablet, and mobile devices.' },
    { icon: '⚡', title: 'Fast & Lightweight', desc: 'Built with React for instant interactions — no page reloads needed.' },
    { icon: '🎨', title: 'Clean UI', desc: 'A distraction-free interface designed to keep you focused.' },
  ];

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="section-title">App <span style={{ color: '#6366f1' }}>Features</span></h1>
        <p className="text-muted" style={{ maxWidth: '500px', margin: '0 auto' }}>
          Everything you need to stay productive, built right in.
        </p>
      </div>

      <div className="row g-4">
        {features.map((f, i) => (
          <div className="col-sm-6 col-lg-4" key={i}>
            <div className="card p-4 h-100">
              <div style={{ fontSize: '2.2rem', marginBottom: '12px' }}>{f.icon}</div>
              <h5 className="fw-bold mb-2">{f.title}</h5>
              <p className="text-muted mb-0" style={{ fontSize: '0.95rem' }}>{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}