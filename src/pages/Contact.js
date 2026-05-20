import React, { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
  };

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="section-title">Contact <span style={{ color: '#6366f1' }}>Us</span></h1>
        <p className="text-muted">Have questions or feedback? We'd love to hear from you.</p>
      </div>

      <div className="row justify-content-center g-4">
        <div className="col-md-5">
          <div className="card p-4">
            <h5 className="fw-bold mb-1">📍 Location</h5>
            <p className="text-muted">Beirut, Lebanon</p>
            <h5 className="fw-bold mb-1">📧 Email</h5>
            <p className="text-muted">hello@taskflow.com</p>
            <h5 className="fw-bold mb-1">📞 Phone</h5>
            <p className="text-muted">+961 1 234 567</p>
          </div>
        </div>

        <div className="col-md-7">
          {submitted ? (
            <div className="card p-5 text-center">
              <div style={{ fontSize: '3rem' }}>🎉</div>
              <h4 className="fw-bold mt-3" style={{ color: '#6366f1' }}>Message Sent!</h4>
              <p className="text-muted">Thanks, {form.name}! We'll get back to you soon.</p>
              <button className="btn-accent btn mt-2" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }); }}>
                Send Another
              </button>
            </div>
          ) : (
            <div className="card p-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Your Name</label>
                  <input type="text" name="name" className="form-control" placeholder="John Doe" value={form.name} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Email Address</label>
                  <input type="email" name="email" className="form-control" placeholder="john@email.com" value={form.email} onChange={handleChange} required />
                </div>
                <div className="mb-4">
                  <label className="form-label fw-semibold">Message</label>
                  <textarea name="message" className="form-control" rows="4" placeholder="Write your message..." value={form.message} onChange={handleChange} required />
                </div>
                <button type="submit" className="btn-accent btn w-100">Send Message 🚀</button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}