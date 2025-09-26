import React, { useState } from 'react';
import api from '../api';
const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
export default function ScheduleForm({ token, onAdded }){
  const [form,setForm] = useState({ title:'', day:'Mon', start:'09:00', end:'10:00', location:''});
  const submit = async (e)=>{
    e.preventDefault();
    try{
      await api.addClass(form, token);
      setForm({ title:'', day:'Mon', start:'09:00', end:'10:00', location:''});
      onAdded();
    }catch(err){ alert(err?.response?.data?.msg || 'Error adding class');}
  };
  return (
    <form onSubmit={submit}>
      <input placeholder="Class Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required />
      <select value={form.day} onChange={e=>setForm({...form,day:e.target.value})}>{days.map(d=> <option key={d} value={d}>{d}</option>)}</select>
      <input type="time" value={form.start} onChange={e=>setForm({...form,start:e.target.value})} required />
      <input type="time" value={form.end} onChange={e=>setForm({...form,end:e.target.value})} required />
      <input placeholder="Location" value={form.location} onChange={e=>setForm({...form,location:e.target.value})} />
      <div style={{marginTop:8}}><button type="submit">Add</button></div>
    </form>
  );
}
