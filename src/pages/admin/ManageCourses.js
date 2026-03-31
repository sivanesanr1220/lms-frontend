import React, { useEffect, useState } from 'react';
import { getAllCoursesAdmin, updateCourseStatus, deleteCourseAdmin } from '../../services/api';

const ManageCourses = () => {
  const [courses, setCourses] = useState([]);
  const [msg, setMsg] = useState('');

  const fetchCourses = () => getAllCoursesAdmin().then(r => setCourses(r.data.data || [])).catch(() => {});
  useEffect(fetchCourses, []);

  const handleStatus = async (id, status) => {
    try { await updateCourseStatus(id, status); setMsg(`Course ${status.toLowerCase()}!`); fetchCourses(); } catch { setMsg('Error'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete course?')) return;
    try { await deleteCourseAdmin(id); setMsg('Deleted!'); fetchCourses(); } catch { setMsg('Error'); }
  };

  return (
    <div>
      <h1 className="page-title">Manage Courses</h1>
      <p className="page-subtitle">Approve, reject or remove courses</p>
      {msg && <div className="alert alert-success" style={{ marginTop: 16 }}>{msg}</div>}
      <div className="card" style={{ marginTop: 24 }}>
        <table>
          <thead><tr><th>Title</th><th>Instructor</th><th>Status</th><th>Enrollments</th><th>Actions</th></tr></thead>
          <tbody>
            {courses.map(c => (
              <tr key={c.id}>
                <td style={{ fontWeight: 600 }}>{c.title}</td>
                <td>{c.instructorName}</td>
                <td>
                  <span className={`badge ${c.status === 'APPROVED' ? 'badge-green' : c.status === 'PENDING' ? 'badge-yellow' : 'badge-red'}`}>
                    {c.status}
                  </span>
                </td>
                <td>{c.enrollmentCount || 0}</td>
                <td style={{ display: 'flex', gap: 8 }}>
                  {c.status !== 'APPROVED' && <button className="btn btn-success btn-sm" onClick={() => handleStatus(c.id, 'APPROVED')}>Approve</button>}
                  {c.status !== 'REJECTED' && <button className="btn btn-outline btn-sm" onClick={() => handleStatus(c.id, 'REJECTED')}>Reject</button>}
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageCourses;
