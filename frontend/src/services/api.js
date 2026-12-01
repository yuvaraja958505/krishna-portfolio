import axios from 'axios';

// Dynamically determine API base URL
const getBaseUrl = () => {
  if (typeof window === 'undefined') {
    return '/backend/api';
  }
  // If Vite env defined
  if (import.meta.env?.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }
  // If running in development Vite server (port 5173)
  if (window.location.port === '5173') {
    return '/api';
  }
  // If running locally on XAMPP subfolder (/krishna)
  if (window.location.pathname.startsWith('/krishna')) {
    return '/krishna/backend/api';
  }
  // Live server (Hostinger root public_html)
  return '/backend/api';
};

const api = axios.create({
  baseURL: getBaseUrl(),
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  timeout: 4000
});

// Request Interceptor: Attach Auth Token
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('admin_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
}, (error) => Promise.reject(error));

// Response Interceptor: Handle Unauthenticated
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (typeof window !== 'undefined' && error.response && error.response.status === 401) {
      // If admin endpoint unauthorized, clear token
      if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_user');
        window.location.href = '/admin/login';
      }
    }
    const data = error.response?.data;
    if (data && typeof data === 'object' && data.message) {
      const enhanced = new Error(data.message);
      enhanced.response = error.response;
      enhanced.data = data;
      return Promise.reject(enhanced);
    }
    return Promise.reject(error.response?.data || error);
  }
);

// Public API Endpoints
export const portfolioApi = {
  getProfile: () => api.get('/profile'),
  getSettings: () => api.get('/settings'),
  getServices: () => api.get('/services'),
  getCoaching: () => api.get('/coaching'),
  getConsulting: () => api.get('/consulting'),
  getMentoring: () => api.get('/mentoring'),
  getAchievements: () => api.get('/achievements'),
  getTestimonials: () => api.get('/testimonials'),
  getKeynotes: () => api.get('/keynotes'),
  getExperience: () => api.get('/experience'),
  getBlogPosts: (params) => api.get('/blog', { params }),
  getBlogCategories: () => api.get('/blog/categories'),
  getBlogPostBySlug: (slug) => api.get(`/blog/${slug}`),
  submitContact: (data) => api.post('/contact', data),
};

// Admin API Endpoints
export const adminApi = {
  login: (credentials) => api.post('/admin/login', credentials),
  logout: () => api.post('/admin/logout'),
  getMe: () => api.get('/admin/me'),
  getDashboardStats: () => api.get('/admin/dashboard'),

  // Profile & Settings
  updateProfile: (data) => api.post('/admin/profile', data),
  updateSettings: (data) => api.post('/admin/settings', data),

  // Services CRUD
  getServices: () => api.get('/admin/services'),
  createService: (data) => api.post('/admin/services', data),
  updateService: (id, data) => api.post(`/admin/services/${id}`, data),
  deleteService: (id) => api.delete(`/admin/services/${id}`),

  // Coaching CRUD
  getCoaching: () => api.get('/admin/coaching'),
  createCoaching: (data) => api.post('/admin/coaching', data),
  updateCoaching: (id, data) => api.post(`/admin/coaching/${id}`, data),
  deleteCoaching: (id) => api.delete(`/admin/coaching/${id}`),

  // Consulting CRUD
  getConsulting: () => api.get('/admin/consulting'),
  createConsulting: (data) => api.post('/admin/consulting', data),
  updateConsulting: (id, data) => api.post(`/admin/consulting/${id}`, data),
  deleteConsulting: (id) => api.delete(`/admin/consulting/${id}`),

  // Mentoring CRUD
  getMentoring: () => api.get('/admin/mentoring'),
  createMentoring: (data) => api.post('/admin/mentoring', data),
  updateMentoring: (id, data) => api.post(`/admin/mentoring/${id}`, data),
  deleteMentoring: (id) => api.delete(`/admin/mentoring/${id}`),

  // Achievements CRUD
  getAchievements: () => api.get('/admin/achievements'),
  createAchievement: (data) => api.post('/admin/achievements', data),
  updateAchievement: (id, data) => api.post(`/admin/achievements/${id}`, data),
  deleteAchievement: (id) => api.delete(`/admin/achievements/${id}`),

  // Testimonials CRUD
  getTestimonials: () => api.get('/admin/testimonials'),
  createTestimonial: (data) => api.post('/admin/testimonials', data),
  updateTestimonial: (id, data) => api.post(`/admin/testimonials/${id}`, data),
  deleteTestimonial: (id) => api.delete(`/admin/testimonials/${id}`),

  // Keynotes & Media CRUD
  getKeynotes: () => api.get('/admin/keynotes'),
  createKeynote: (data) => api.post('/admin/keynotes', data),
  updateKeynote: (id, data) => api.post(`/admin/keynotes/${id}`, data),
  deleteKeynote: (id) => api.delete(`/admin/keynotes/${id}`),

  // Experience & Qualifications CRUD
  createExperience: (data) => api.post('/admin/experience', data),
  updateExperience: (id, data) => api.post(`/admin/experience/${id}`, data),
  deleteExperience: (id) => api.delete(`/admin/experience/${id}`),
  createQualification: (data) => api.post('/admin/qualifications', data),
  updateQualification: (id, data) => api.post(`/admin/qualifications/${id}`, data),
  deleteQualification: (id) => api.delete(`/admin/qualifications/${id}`),

  // Blog CRUD
  getBlogPosts: () => api.get('/admin/blog'),
  createBlogPost: (data) => api.post('/admin/blog', data),
  updateBlogPost: (id, data) => api.post(`/admin/blog/${id}`, data),
  deleteBlogPost: (id) => api.delete(`/admin/blog/${id}`),

  // Contact Messages
  getContactMessages: () => api.get('/admin/contact'),
  markContactRead: (id) => api.put(`/admin/contact/${id}/read`),
  deleteContactMessage: (id) => api.delete(`/admin/contact/${id}`),
  exportContactCsvUrl: () => `${getBaseUrl()}/admin/contact/export`,

  // Media Upload
  uploadMedia: (formData) => api.post('/admin/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getMedia: () => api.get('/admin/media')
};

export default api;
