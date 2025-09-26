import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const api = axios.create({ baseURL: API_URL });
export default {
  register: (data)=> api.post('/api/auth/register', data),
  login: (data)=> api.post('/api/auth/login', data),
  getClasses: (token)=> api.get('/api/classes', { headers: { 'x-auth-token': token }}),
  addClass: (data,token)=> api.post('/api/classes', data, { headers: { 'x-auth-token': token }}),
  deleteClass: (id,token)=> api.delete('/api/classes/'+id, { headers: { 'x-auth-token': token }})
};
