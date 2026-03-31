import React, { useEffect, useState } from 'react';
import { getAvailableCourses, enroll } from '../../services/api';
import { Link } from 'react-router-dom';

const BrowseCourses = () => {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => { getAvailableCourses().then(r => setCourses(r.data.data || [])).catch(() => {}); }, []);

  const handleEnroll = async (id) => {
    try { await enroll(id); setMsg('Enrolled successfully!'); } catch (err) { setMsg(err.response?.data?.message || 'Error'); }
  };

  const filtered = courses.filter(c => c.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <h1 className="page-title">Browse Courses</h1>
      <p className="page-subtitle">{courses.length} courses available</p>

      {msg && <div className="alert alert-success" style={{ marginTop: 12 }}>{msg}</div>}

      <div style={{ marginTop: 20, marginBottom: 24 }}>
        <input placeholder="🔍  Search courses..." value={search} onChange={e => setSearch(e.target.value)}
          style={{ maxWidth: 400, padding: '11px 16px', borderRadius: 10 }} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
        {filtered.map(c => (
          <div key={c.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ background: 'linear-gradient(135deg, #2563EB, #3B82F6)', borderRadius: 10, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36 }}>📚</div>
            <h3 style={{ fontWeight: 700 }}>{c.title}</h3>
            <p style={{ color: '#64748B', fontSize: 13, flex: 1 }}>{c.description?.slice(0, 100)}...</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#94A3B8' }}>
              <span>👨‍🏫 {c.instructorName}</span>
              <span>👥 {c.enrollmentCount} students</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Link to={`/student/courses/${c.id}`} className="btn btn-outline btn-sm">View</Link>
              <button className="btn btn-primary btn-sm" onClick={() => handleEnroll(c.id)}>Enroll</button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: 48, color: '#64748B' }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
          <p>No courses found matching "{search}"</p>
        </div>
      )}
    </div>
  );
};

export default BrowseCourses;
