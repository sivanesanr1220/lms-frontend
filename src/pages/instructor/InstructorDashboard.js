import React, { useEffect, useState } from 'react';
import { getMyCourses } from '../../services/api';
import StatCard from '../../components/StatCard';
import { Link } from 'react-router-dom';

const InstructorDashboard = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => { getMyCourses().then(r => setCourses(r.data.data || [])).catch(() => {}); }, []);

  const approved = courses.filter(c => c.status === 'APPROVED').length;
  const totalEnrollments = courses.reduce((s, c) => s + (c.enrollmentCount || 0), 0);

  return (
    <div>
      <h1 className="page-title">Instructor Dashboard</h1>
      <p className="page-subtitle">Manage your courses and track student progress</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20, marginTop: 28 }}>
        <StatCard label="My Courses" value={courses.length} icon="📚" color="#2563EB" />
        <StatCard label="Approved" value={approved} icon="✅" color="#10B981" />
        <StatCard label="Total Enrollments" value={totalEnrollments} icon="🎓" color="#8B5CF6" />
      </div>

      <div style={{ marginTop: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700 }}>Your Courses</h2>
        <Link to="/instructor/create-course" className="btn btn-primary btn-sm">+ New Course</Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
        {courses.map(c => (
          <div key={c.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <h3 style={{ fontWeight: 700, fontSize: 15 }}>{c.title}</h3>
              <span className={`badge ${c.status === 'APPROVED' ? 'badge-green' : c.status === 'PENDING' ? 'badge-yellow' : 'badge-red'}`}>{c.status}</span>
            </div>
            <p style={{ color: '#64748B', fontSize: 13, flex: 1 }}>{c.description?.slice(0, 80)}...</p>
            <div style={{ display: 'flex', gap: 8 }}>
              <Link to={`/instructor/courses/${c.id}/lessons`} className="btn btn-primary btn-sm">Manage Lessons</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InstructorDashboard;
