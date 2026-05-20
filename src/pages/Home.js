import React, { useState } from 'react';

export default function Home() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Build my React project', done: false },
    { id: 2, text: 'Push to GitHub', done: false },
    { id: 3, text: 'Submit assignment', done: false },
  ]);
  const [input, setInput] = useState('');

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input, done: false }]);
    setInput('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const done = tasks.filter(t => t.done).length;

  return (
    <>
      <div className="hero-section">
        <div className="container">
          <h1>Manage Your Tasks <span style={{ color: '#818cf8' }}>Effortlessly</span></h1>
          <p>TaskFlow helps you stay organized, focused, and productive every day.</p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <span className="badge-accent">{tasks.length} Total Tasks</span>
            <span className="badge-accent">{done} Completed</span>
            <span className="badge-accent">{tasks.length - done} Remaining</span>
          </div>
        </div>
      </div>

      <div className="container py-5" style={{ maxWidth: '650px' }}>
        <h2 className="section-title mb-4">📝 My Tasks</h2>

        <div className="d-flex gap-2 mb-4">
          <input
            type="text"
            className="form-control"
            placeholder="Add a new task..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTask()}
          />
          <button className="btn-accent btn" onClick={addTask}>Add</button>
        </div>

        {tasks.length === 0 && (
          <p className="text-center text-muted mt-4">No tasks yet! Add one above 🎉</p>
        )}

        {tasks.map(task => (
          <div key={task.id} className={`task-item ${task.done ? 'done' : ''}`}>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
              style={{ accentColor: '#6366f1', width: '18px', height: '18px' }}
            />
            <span className="flex-grow-1">{task.text}</span>
            <button
              onClick={() => deleteTask(task.id)}
              style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '1.1rem', cursor: 'pointer' }}
            >🗑️</button>
          </div>
        ))}
      </div>
    </>
  );
}