import React, { useState, useEffect } from 'react';
import api from './api';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
function App(){
  const [user, setUser] = useState(()=> localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null);
  const [token, setToken] = useState(()=> localStorage.getItem('token') || null);
  useEffect(()=>{ if(user) localStorage.setItem('user', JSON.stringify(user)); else localStorage.removeItem('user'); },[user]);
  useEffect(()=>{ if(token) localStorage.setItem('token', token); else localStorage.removeItem('token'); },[token]);
  if(!user) return <Auth onLogin={(u,t)=>{ setUser(u); setToken(t); }} />;
  return <Dashboard user={user} token={token} onLogout={()=>{ setUser(null); setToken(null); }} />;
}
export default App;
