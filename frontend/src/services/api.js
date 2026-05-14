import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

// Problems
export const getProblems = () => api.get('/problems');
export const getProblem = (id) => api.get(`/problems/${id}`);
export const createProblem = (data) => api.post('/problems', data);
export const updateProblem = (id, data) => api.put(`/problems/${id}`, data);
export const deleteProblem = (id) => api.delete(`/problems/${id}`);
export const solveProblem = (id, quality) => api.post(`/problems/${id}/solve?quality=${quality}`);

// Revisions
export const getDueProblems = () => api.get('/problems/due');
export const getDueToday = () => api.get('/problems/due-today');
export const getUpcoming = () => api.get('/problems/upcoming');

// Analytics
export const getDashboardStats = () => api.get('/analytics/dashboard');

// LeetCode
export const getLeetCodeStats = (username) => api.get(`/leetcode/stats/${username}`);

// Filtering
export const filterProblems = (params) => api.get('/problems/filter', { params });

export default api;
