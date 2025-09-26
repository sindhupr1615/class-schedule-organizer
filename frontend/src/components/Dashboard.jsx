import React, { useEffect, useState } from 'react';
import api from '../api';
import ScheduleForm from './ScheduleForm';
import ScheduleList from './ScheduleList';
import Chatbot from './Chatbot';
export default function Dashboard({ user, token, onLogout }){
  const [classes, setClasses] = useState([]);
  const load = async ()=>{ try{ const res = await api.getClasses(token); setClasses(res.data);}catch(err){ console.error(err); } };
  useEffect(()=>{ load(); },[]);
  return (
    <div className="container">
      <header><h1>Welcome, {user.name}</h1><div><button onClick={onLogout}>Logout</button></div></header>
      <div style={{display:'grid', gridTemplateColumns:'1fr 360px', gap:12}}>
        <div>
          <div className="card">
            <h3>Add Class</h3>
            <ScheduleForm token={token} onAdded={()=>load()} />
          </div>
          <div className="card">
            <h3>Your Classes</h3>
            <ScheduleList classes={classes} token={token} onDeleted={()=>load()} />
          </div>
        </div>
        <div>
          <div className="card">
            <h3>Academic Bot</h3>
            <Chatbot classes={classes} />
          </div>
          <div className="card">
            <h3>Quick Tips</h3>
            <ul>
              <li>Bot can tell free slots and detect conflicts.</li>
              <li>Add classes for each day and time.</li>
              <li>Use 24-hour format like 09:00 or 14:30.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
