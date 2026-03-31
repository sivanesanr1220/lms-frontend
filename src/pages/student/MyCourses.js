import React, { useEffect, useState } from 'react';
import { getMyEnrollments } from '../../services/api';
import { Link } from 'react-router-dom';

const MyCourses = () => {
  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => { getMyEnrollments().then(r => setEnrollments(r.data.data || [])).catch(() => {}); }, []);

  return (
    <div>
      <h1 className="page-title">My Courses</h1>
      <p className="page-subtitle">All your enrolled courses</p>

      {enrollments.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 64, marginTop: 24 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📚</div>
          <p style={{ color: '#64748B', marginBottom: 16 }}>You haven't enrolled in any courses yet.</p>
          <Link to="/student/courses" className="btn btn-primary">Browse Courses</Link>
        </div>
      ) : (
        <div style={{ marginTop: 24 }}>
          <table>
            <thead><tr><th>Course</th><th>Enrolled On</th><th>Progress</th><th>Action</th></tr></thead>
            <tbody>
              {enrollments.map(e => (
                <tr key={e.id}>
                  <td style={{ fontWeight: 600 }}>{e.courseTitle}</td>
                  <td style={{ color: '#64748B', fontSize: 13 }}>{new Date(e.enrolledAt).toLocaleDateString()}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ background: '#E2E8F0', borderRadius: 100, height: 8, width: 100, overflow: 'hidden' }}>
                        <div style={{ width: `${e.progress}%`, background: '#2563EB', height: '100%', borderRadius: 100 }} />
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 600, color: '#2563EB' }}>{e.progress}%</span>
                    </div>
                  </td>
                  <td><Link to={`/student/courses/${e.courseId}`} className="btn btn-primary btn-sm">Continue</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyCourses;
