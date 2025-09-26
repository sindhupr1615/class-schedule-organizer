import React from 'react';
import api from '../api';
export default function ScheduleList({ classes, token, onDeleted }){
  const remove = async (id)=>{ if(!confirm('Delete this class?')) return; await api.deleteClass(id, token); onDeleted(); };
  if(!classes.length) return <div className="muted">No classes yet</div>;
  // group by day
  const byDay = {};
  classes.forEach(c=>{ byDay[c.day] = byDay[c.day]||[]; byDay[c.day].push(c); });
  return (
    <div>
      {Object.keys(byDay).map(day=>(
        <div key={day} style={{marginBottom:8}}>
          <h4>{day}</h4>
          <div className="classes-grid">
            {byDay[day].map(c=>(
              <div key={c._id} className="card">
                <strong>{c.title}</strong>
                <div>{c.start} - {c.end}</div>
                <div className="muted">{c.location}</div>
                <div style={{marginTop:8}}><button onClick={()=>remove(c._id)}>Delete</button></div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
