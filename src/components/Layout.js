import React from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const Layout = ({ children }) => (
  <div style={{ minHeight: '100vh', background: '#F8FAFC' }}>
    <Navbar />
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '32px', maxWidth: 1100 }}>
        {children}
      </main>
    </div>
  </div>
);

export default Layout;
