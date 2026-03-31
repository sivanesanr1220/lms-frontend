import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createCourse } from '../../services/api';

const CreateCourse = () => {
  const [form, setForm] = useState({ title: '', description: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      await createCourse(form);
      navigate('/instructor/courses');
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating course');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ maxWidth: 600 }}>
      <h1 className="page-title">Create New Course</h1>
      <p className="page-subtitle">Fill in the details — it will be pending admin approval</p>

      <div className="card" style={{ marginTop: 24 }}>
        {error && <div className="alert alert-error" style={{ marginBottom: 20 }}>{error}</div>}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="form-group">
            <label className="form-label">Course Title</label>
            <input type="text" placeholder="e.g. Full Stack Java Development" value={form.title}
              onChange={e => setForm({...form, title: e.target.value})} required />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea rows={5} placeholder="Describe what students will learn..." value={form.description}
              onChange={e => setForm({...form, description: e.target.value})}
              style={{ resize: 'vertical', borderRadius: 8, padding: 12, border: '1.5px solid #E2E8F0', fontFamily: 'inherit', fontSize: 14 }} required />
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating...' : 'Create Course'}
            </button>
            <button type="button" className="btn btn-outline" onClick={() => navigate(-1)}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCourse;
