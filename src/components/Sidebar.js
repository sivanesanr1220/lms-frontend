import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const adminLinks = [
  { to: '/admin', label: 'Dashboard', icon: '📊' },
  { to: '/admin/users', label: 'Users', icon: '👥' },
  { to: '/admin/courses', label: 'Courses', icon: '📚' },
];

const instructorLinks = [
  { to: '/instructor', label: 'Dashboard', icon: '📊' },
  { to: '/instructor/courses', label: 'My Courses', icon: '📚' },
  { to: '/instructor/create-course', label: 'Create Course', icon: '➕' },
];

const studentLinks = [
  { to: '/student', label: 'Dashboard', icon: '📊' },
  { to: '/student/courses', label: 'Browse Courses', icon: '🔍' },
  { to: '/student/my-courses', label: 'My Courses', icon: '📚' },
];

const Sidebar = () => {
  const { user } = useAuth();
  const links = user?.role === 'ADMIN' ? adminLinks : user?.role === 'INSTRUCTOR' ? instructorLinks : studentLinks;

  return (
    <aside style={{
      width: 220, background: '#fff', borderRight: '1.5px solid #E2E8F0',
      minHeight: 'calc(100vh - 64px)', padding: '24px 0', flexShrink: 0
    }}>
      {links.map(link => (
        <NavLink key={link.to} to={link.to} end={link.to.split('/').length === 2}
          style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '10px 24px', fontSize: 14, fontWeight: 600,
            color: isActive ? '#2563EB' : '#475569',
            background: isActive ? '#EFF6FF' : 'transparent',
            borderRight: isActive ? '3px solid #2563EB' : '3px solid transparent',
            transition: 'all .15s'
          })}>
          <span style={{ fontSize: 16 }}>{link.icon}</span>
          {link.label}
        </NavLink>
      ))}
    </aside>
  );
};

export default Sidebar;
