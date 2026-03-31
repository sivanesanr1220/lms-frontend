import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  const dashLink = user?.role === 'ADMIN' ? '/admin' : user?.role === 'INSTRUCTOR' ? '/instructor' : '/student';

  return (
    <nav style={{
      background: '#fff', borderBottom: '1.5px solid #E2E8F0',
      padding: '0 32px', display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', height: 64, position: 'sticky', top: 0, zIndex: 100,
      boxShadow: '0 2px 8px rgba(37,99,235,.06)'
    }}>
      <Link to={dashLink} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10, background: '#2563EB',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <svg width="18" height="18" fill="white" viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
        <span style={{ fontWeight: 800, fontSize: 18, color: '#0F172A' }}>LearnHub</span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        {user && (
          <>
            <span style={{
              background: '#EFF6FF', color: '#2563EB', padding: '4px 12px',
              borderRadius: 100, fontSize: 12, fontWeight: 700
            }}>{user.role}</span>
            <span style={{ fontSize: 14, color: '#475569', fontWeight: 500 }}>
              Hi, {user.name}
            </span>
            <button className="btn btn-outline btn-sm" onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
