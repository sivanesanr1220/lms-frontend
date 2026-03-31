import React, { useEffect, useState } from 'react';
import { getUsers, updateUserRole, deleteUser } from '../../services/api';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');

  const fetchUsers = () => { setLoading(true); getUsers().then(r => { setUsers(r.data.data || []); setLoading(false); }).catch(() => setLoading(false)); };
  useEffect(fetchUsers, []);

  const handleRoleChange = async (id, role) => {
    try { await updateUserRole(id, role); setMsg('Role updated!'); fetchUsers(); } catch { setMsg('Error'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete user?')) return;
    try { await deleteUser(id); setMsg('User deleted!'); fetchUsers(); } catch { setMsg('Error'); }
  };

  return (
    <div>
      <h1 className="page-title">Manage Users</h1>
      <p className="page-subtitle">View, update roles, and remove users</p>
      {msg && <div className="alert alert-success" style={{ marginTop: 16 }}>{msg}</div>}
      <div className="card" style={{ marginTop: 24 }}>
        {loading ? <p>Loading...</p> : (
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Actions</th></tr></thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td style={{ fontWeight: 600 }}>{u.name}</td>
                  <td style={{ color: '#64748B' }}>{u.email}</td>
                  <td>
                    <select value={u.role} onChange={e => handleRoleChange(u.id, e.target.value)}
                      style={{ width: 'auto', padding: '5px 10px', borderRadius: 6, fontSize: 13, border: '1.5px solid #E2E8F0' }}>
                      <option>STUDENT</option><option>INSTRUCTOR</option><option>ADMIN</option>
                    </select>
                  </td>
                  <td style={{ color: '#64748B', fontSize: 13 }}>{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(u.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ManageUsers;
