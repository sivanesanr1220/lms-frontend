import React, { useEffect, useState } from 'react';
import { getMyEnrollments, getAvailableCourses } from '../../services/api';
import StatCard from '../../components/StatCard';
import { Link } from 'react-router-dom';

const StudentDashboard = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [totalCourses, setTotalCourses] = useState(0);

  useEffect(() => {
    getMyEnrollments().then(r => setEnrollments(r.data.data || [])).catch(() => {});
    getAvailableCourses().then(r => setTotalCourses((r.data.data || []).length)).catch(() => {});
  }, []);

  const avgProgress = enrollments.length ? Math.round(enrollments.reduce((s, e) => s + e.progress, 0) / enrollments.length) : 0;

  return (
    <div>
      <h1 className="page-title">My Learning</h1>
      <p className="page-subtitle">Track your progress and continue learning</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20, marginTop: 28 }}>
        <StatCard label="Enrolled Courses" value={enrollments.length} icon="📚" color="#2563EB" />
        <StatCard label="Avg. Progress" value={`${avgProgress}%`} icon="📈" color="#10B981" />
        <StatCard label="Available Courses" value={totalCourses} icon="🔍" color="#8B5CF6" />
      </div>

      <div style={{ marginTop: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700 }}>In Progress</h2>
          <Link to="/student/courses" className="btn btn-outline btn-sm">Browse More</Link>
        </div>

        {enrollments.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: 48 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📚</div>
            <p style={{ color: '#64748B', marginBottom: 16 }}>You're not enrolled in any courses yet.</p>
            <Link to="/student/courses" className="btn btn-primary">Browse Courses</Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
            {enrollments.map(e => (
              <div key={e.id} className="card">
                <h3 style={{ fontWeight: 700, marginBottom: 8 }}>{e.courseTitle}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#64748B', marginBottom: 10 }}>
                  <span>Progress</span><span style={{ fontWeight: 700, color: '#2563EB' }}>{e.progress}%</span>
                </div>
                <div style={{ background: '#E2E8F0', borderRadius: 100, height: 8, overflow: 'hidden' }}>
                  <div style={{ width: `${e.progress}%`, background: '#2563EB', height: '100%', borderRadius: 100, transition: 'width .3s' }} />
                </div>
                <Link to={`/student/courses/${e.courseId}`} className="btn btn-primary btn-sm" style={{ marginTop: 14, display: 'block', textAlign: 'center' }}>Continue</Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
