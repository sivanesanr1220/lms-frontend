import React from 'react';

const StatCard = ({ label, value, icon, color = '#2563EB' }) => (
  <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
    <div style={{
      width: 52, height: 52, borderRadius: 14, background: color + '18',
      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0
    }}>
      {icon}
    </div>
    <div>
      <div style={{ fontSize: 28, fontWeight: 800, color: '#0F172A' }}>{value}</div>
      <div style={{ fontSize: 13, color: '#64748B', fontWeight: 500 }}>{label}</div>
    </div>
  </div>
);

export default StatCard;
