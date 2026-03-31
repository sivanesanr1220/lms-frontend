import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getCourseDetails, getLessons, getMyEnrollments, updateProgress } from '../../services/api';

const CourseView = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [enrollment, setEnrollment] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);

  useEffect(() => {
    getCourseDetails(id).then(r => setCourse(r.data.data)).catch(() => {});
    getLessons(id).then(r => setLessons(r.data.data || [])).catch(() => {});
    getMyEnrollments().then(r => {
      const found = (r.data.data || []).find(e => e.courseId === parseInt(id));
      setEnrollment(found || null);
    }).catch(() => {});
  }, [id]);

  const handleProgress = async (progress) => {
    if (!enrollment) return;
    try { const r = await updateProgress(enrollment.id, progress); setEnrollment(r.data.data); } catch {}
  };

  if (!course) return <div style={{ padding: 40, textAlign: 'center' }}>Loading...</div>;

  return (
    <div>
      <div style={{ background: 'linear-gradient(135deg, #1D4ED8, #2563EB)', borderRadius: 16, padding: 32, color: 'white', marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800 }}>{course.title}</h1>
        <p style={{ opacity: .85, marginTop: 8 }}>{course.description}</p>
        <div style={{ marginTop: 16, display: 'flex', gap: 20, fontSize: 14, opacity: .9 }}>
          <span>👨‍🏫 {course.instructorName}</span>
          <span>📝 {lessons.length} lessons</span>
        </div>
      </div>

      {enrollment && (
        <div className="card" style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontWeight: 600 }}>Your Progress</span>
            <span style={{ fontWeight: 700, color: '#2563EB' }}>{enrollment.progress}%</span>
          </div>
          <div style={{ background: '#E2E8F0', borderRadius: 100, height: 10, overflow: 'hidden', marginBottom: 12 }}>
            <div style={{ width: `${enrollment.progress}%`, background: '#2563EB', height: '100%', borderRadius: 100 }} />
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {[25, 50, 75, 100].map(p => (
              <button key={p} className={`btn btn-sm ${enrollment.progress >= p ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => handleProgress(p)}>{p}%</button>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 24 }}>
        <div className="card" style={{ padding: 16, alignSelf: 'start' }}>
          <h3 style={{ fontWeight: 700, marginBottom: 14, fontSize: 15 }}>Lessons</h3>
          {lessons.map((l, i) => (
            <div key={l.id} onClick={() => setActiveLesson(l)}
              style={{ padding: '10px 12px', borderRadius: 8, cursor: 'pointer', marginBottom: 4,
                background: activeLesson?.id === l.id ? '#EFF6FF' : 'transparent',
                border: activeLesson?.id === l.id ? '1.5px solid #BFDBFE' : '1.5px solid transparent',
                transition: 'all .15s' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: '#2563EB', background: '#EFF6FF', padding: '2px 7px', borderRadius: 100 }}>{i + 1}</span>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{l.title}</span>
              </div>
              <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 3, paddingLeft: 26 }}>{l.contentType}</div>
            </div>
          ))}
        </div>

        <div className="card">
          {activeLesson ? (
            <>
              <h2 style={{ fontWeight: 700, marginBottom: 16 }}>{activeLesson.title}</h2>
              {activeLesson.mediaUrl && activeLesson.contentType === 'VIDEO' && (
                <video controls style={{ width: '100%', borderRadius: 8, marginBottom: 16 }}>
                  <source src={activeLesson.mediaUrl} />
                </video>
              )}
              {activeLesson.content && <p style={{ lineHeight: 1.8, color: '#334155' }}>{activeLesson.content}</p>}
              {activeLesson.mediaUrl && activeLesson.contentType === 'PDF' && (
                <a href={activeLesson.mediaUrl} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ marginTop: 16 }}>
                  📄 View PDF
                </a>
              )}
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: 48, color: '#64748B' }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>👈</div>
              <p>Select a lesson to begin</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseView;
