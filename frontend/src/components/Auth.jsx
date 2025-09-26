import React, {useState} from 'react';
import api from '../api';
export default function Auth({ onLogin }){
  const [isLogin,setIsLogin]=useState(true);
  const [form,setForm]=useState({ name:'', email:'', password:''});
  const submit = async (e)=>{
    e.preventDefault();
    try{
      if(isLogin){
        const res = await api.login({ email: form.email, password: form.password });
        onLogin(res.data.user, res.data.token);
      }else{
        const res = await api.register({ name: form.name, email: form.email, password: form.password });
        onLogin(res.data.user, res.data.token);
      }
    }catch(err){ alert(err?.response?.data?.msg || 'Error');}
  };
  return (
    <div className="container">
      <header><h1>Class Schedule Organizer</h1></header>
      <div className="card">
        <h3>{isLogin ? 'Login' : 'Register'}</h3>
        <form onSubmit={submit}>
          {!isLogin && <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />}
          <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
          <input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
          <div>
            <button type="submit">{isLogin ? 'Login' : 'Register'}</button>
            <button type="button" onClick={()=>setIsLogin(!isLogin)} style={{marginLeft:8}}>{isLogin ? 'Go to Register' : 'Go to Login'}</button>
          </div>
        </form>
      </div>
      <p className="muted">Use this demo to create an account and manage classes. No payment, no OpenAI.</p>
    </div>
  );
}
