import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080';
const api = axios.create({ baseURL: API_BASE });

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(res => res, err => {
  if (err.response?.status === 401) { localStorage.clear(); window.location.href = '/login'; }
  return Promise.reject(err);
});

export const login = (data) => api.post('/api/auth/login', data);
export const register = (data) => api.post('/api/auth/register', data);
export const getUsers = () => api.get('/api/admin/users');
export const updateUserRole = (id, role) => api.put(`/api/admin/users/${id}/role?role=${role}`);
export const deleteUser = (id) => api.delete(`/api/admin/users/${id}`);
export const getAllCoursesAdmin = () => api.get('/api/admin/courses');
export const updateCourseStatus = (id, status) => api.put(`/api/admin/courses/${id}/status?status=${status}`);
export const deleteCourseAdmin = (id) => api.delete(`/api/admin/courses/${id}`);
export const getMyCourses = () => api.get('/api/instructor/courses');
export const createCourse = (data) => api.post('/api/instructor/courses', data);
export const updateCourse = (id, data) => api.put(`/api/instructor/courses/${id}`, data);
export const addLesson = (courseId, data) => api.post(`/api/instructor/courses/${courseId}/lessons`, data);
export const deleteLesson = (lessonId) => api.delete(`/api/instructor/lessons/${lessonId}`);
export const getCourseEnrollments = (courseId) => api.get(`/api/instructor/courses/${courseId}/enrollments`);
export const getAvailableCourses = () => api.get('/api/student/courses');
export const getCourseDetails = (id) => api.get(`/api/student/courses/${id}`);
export const getLessons = (courseId) => api.get(`/api/student/courses/${courseId}/lessons`);
export const enroll = (courseId) => api.post(`/api/student/enroll/${courseId}`);
export const unenroll = (courseId) => api.delete(`/api/student/unenroll/${courseId}`);
export const getMyEnrollments = () => api.get('/api/student/my-enrollments');
export const updateProgress = (enrollmentId, progress) => api.put(`/api/student/enrollments/${enrollmentId}/progress?progress=${progress}`);

export default api;
