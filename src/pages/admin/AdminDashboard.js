import React, { useEffect, useState } from 'react';
import { getUsers, getAllCoursesAdmin } from '../../services/api';
import StatCard from '../../components/StatCard';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    getUsers().then(r => setUsers(r.data.data || [])).catch(() => {});
    getAllCoursesAdmin().then(r => setCourses(r.data.data || [])).catch(() => {});
  }, []);

  const pending = courses.filter(c => c.status === 'PENDING').length;
  const students = users.filter(u => u.role === 'STUDENT').length;
  const instructors = users.filter(u => u.role === 'INSTRUCTOR').length;

  return (
    <div>
      <h1 className="page-title">Admin Dashboard</h1>
      <p className="page-subtitle">Overview of the entire platform</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20, marginTop: 28 }}>
        <StatCard label="Total Users" value={users.length} icon="👥" color="#2563EB" />
        <StatCard label="Students" value={students} icon="🎓" color="#10B981" />
        <StatCard label="Instructors" value={instructors} icon="👨‍🏫" color="#8B5CF6" />
        <StatCard label="Total Courses" value={courses.length} icon="📚" color="#F59E0B" />
        <StatCard label="Pending Approval" value={pending} icon="⏳" color="#EF4444" />
      </div>

      <div style={{ marginTop: 32 }}>
        <div className="card">
          <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Recent Courses</h2>
          <table>
            <thead><tr><th>Title</th><th>Instructor</th><th>Status</th></tr></thead>
            <tbody>
              {courses.slice(0, 5).map(c => (
                <tr key={c.id}>
                  <td style={{ fontWeight: 500 }}>{c.title}</td>
                  <td>{c.instructorName}</td>
                  <td>
                    <span className={`badge ${c.status === 'APPROVED' ? 'badge-green' : c.status === 'PENDING' ? 'badge-yellow' : 'badge-red'}`}>
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
