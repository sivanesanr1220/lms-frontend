import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getLessons, addLesson, deleteLesson } from '../../services/api';

const ManageLessons = () => {
  const { courseId } = useParams();
  const [lessons, setLessons] = useState([]);
  const [form, setForm] = useState({ title: '', content: '', contentType: 'TEXT', mediaUrl: '', lessonOrder: 1 });
  const [msg, setMsg] = useState('');
  const [showForm, setShowForm] = useState(false);

  const fetchLessons = () => getLessons(courseId).then(r => setLessons(r.data.data || [])).catch(() => {});
  useEffect(fetchLessons, [courseId]);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await addLesson(courseId, { ...form, lessonOrder: parseInt(form.lessonOrder) });
      setMsg('Lesson added!'); setShowForm(false);
      setForm({ title: '', content: '', contentType: 'TEXT', mediaUrl: '', lessonOrder: lessons.length + 2 });
      fetchLessons();
    } catch (err) { setMsg('Error: ' + (err.response?.data?.message || 'Failed')); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this lesson?')) return;
    try { await deleteLesson(id); setMsg('Deleted!'); fetchLessons(); } catch { setMsg('Error'); }
  };

  return (
    <div>
      <h1 className="page-title">Manage Lessons</h1>
      <p className="page-subtitle">Course ID: {courseId}</p>
      {msg && <div className="alert alert-success" style={{ marginTop: 12 }}>{msg}</div>}

      <div style={{ marginTop: 24, display: 'flex', justifyContent: 'flex-end' }}>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Lesson'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginTop: 16 }}>
          <h3 style={{ fontWeight: 700, marginBottom: 16 }}>New Lesson</h3>
          <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="form-group">
                <label className="form-label">Title</label>
                <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} required placeholder="Lesson title" />
              </div>
              <div className="form-group">
                <label className="form-label">Type</label>
                <select value={form.contentType} onChange={e => setForm({...form, contentType: e.target.value})}>
                  <option>TEXT</option><option>VIDEO</option><option>PDF</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Content</label>
              <textarea rows={4} value={form.content} onChange={e => setForm({...form, content: e.target.value})} placeholder="Lesson content..."
                style={{ resize: 'vertical', borderRadius: 8, padding: 12, border: '1.5px solid #E2E8F0', fontFamily: 'inherit', fontSize: 14 }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div className="form-group">
                <label className="form-label">Media URL (optional)</label>
                <input value={form.mediaUrl} onChange={e => setForm({...form, mediaUrl: e.target.value})} placeholder="https://..." />
              </div>
              <div className="form-group">
                <label className="form-label">Order</label>
                <input type="number" value={form.lessonOrder} onChange={e => setForm({...form, lessonOrder: e.target.value})} min={1} />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Add Lesson</button>
          </form>
        </div>
      )}

      <div style={{ marginTop: 24 }}>
        {lessons.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: 48, color: '#64748B' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>📝</div>
            <p>No lessons yet. Add your first lesson above.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {lessons.map((l, i) => (
              <div key={l.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#2563EB', flexShrink: 0 }}>{i + 1}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{l.title}</div>
                  <div style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>{l.contentType} {l.mediaUrl && '· Has media'}</div>
                </div>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(l.id)}>Delete</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageLessons;
