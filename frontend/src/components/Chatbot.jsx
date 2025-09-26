import React, { useState, useRef, useEffect } from 'react';
// Simple rule-based Academic Bot
export default function Chatbot({ classes }){
  const [messages, setMessages] = useState([{from:'bot', text:'Hi! Ask me for free slots or type help.'}]);
  const [input,setInput] = useState('');
  const box = useRef();
  useEffect(()=>{ if(box.current) box.current.scrollTop = box.current.scrollHeight; },[messages]);
  const send = ()=>{
    if(!input.trim()) return;
    const txt = input.trim();
    setMessages(m=>[...m, {from:'user', text:txt}]);
    setInput('');
    setTimeout(()=> respond(txt), 300);
  };
  function timeToMin(t){ const [a,b]=t.split(':').map(Number); return a*60+b; }
  function respond(txt){
    const t = txt.toLowerCase();
    if(t.includes('help')) return setMessages(m=>[...m, {from:'bot', text:'Try: "free slots on Tue", "conflicts", "my schedule"'}]);
    if(t.includes('conflict')||t.includes('conflicts')) {
      // detect any conflicts present already
      const conflicts = [];
      for(const day of ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']){
        const list = classes.filter(c=>c.day===day).sort((a,b)=> timeToMin(a.start)-timeToMin(b.start));
        for(let i=1;i<list.length;i++){
          if(timeToMin(list[i].start) < timeToMin(list[i-1].end)){
            conflicts.push(`${day}: ${list[i-1].title} overlaps ${list[i].title}`);
          }
        }
      }
      return setMessages(m=>[...m, {from:'bot', text: conflicts.length? conflicts.join('\n') : 'No conflicts found'}]);
    }
    if(t.startsWith('free slots') || t.startsWith('free slot') || t.includes('free slots on')){
      // try to parse day
      const day = ['mon','tue','wed','thu','fri','sat','sun'].find(d=> t.includes(d)) || null;
      if(!day) return setMessages(m=>[...m, {from:'bot', text:'Please say "free slots on Tue" (include day)'}]);
      const Day = day.slice(0,1).toUpperCase()+day.slice(1,3);
      const list = classes.filter(c=>c.day===Day).sort((a,b)=> timeToMin(a.start)-timeToMin(b.start));
      // working day 08:00 to 20:00
      const slots = [];
      let cursor = timeToMin('08:00');
      for(const c of list){
        const s = timeToMin(c.start);
        if(s - cursor >= 30) slots.push(`${format(cursor)} - ${format(s)}`);
        cursor = Math.max(cursor, timeToMin(c.end));
      }
      if(timeToMin('20:00') - cursor >= 30) slots.push(`${format(cursor)} - 20:00`);
      return setMessages(m=>[...m, {from:'bot', text: slots.length? slots.join('\n') : 'No free slots (or full)'}]);
    }
    if(t.includes('my schedule') || t.includes('schedule')){
      if(!classes.length) return setMessages(m=>[...m, {from:'bot', text:'You have no classes yet.'}]);
      const lines = classes.map(c=>`${c.day} ${c.start}-${c.end}: ${c.title}`);
      return setMessages(m=>[...m, {from:'bot', text: lines.join('\n')}]);
    }
    // default fallback
    setMessages(m=>[...m, {from:'bot', text:"Sorry, I didn't understand. Try 'help'."}]);
  }
  function format(min){ const h = Math.floor(min/60).toString().padStart(2,'0'); const m = (min%60).toString().padStart(2,'0'); return `${h}:${m}`; }
  return (
    <div>
      <div ref={box} className="chatbox">
        {messages.map((m,i)=> <div key={i} className={'msg '+(m.from==='user'?'user':'bot')}>{m.text}</div>)}
      </div>
      <div style={{display:'flex', gap:8, marginTop:8}}>
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter' && send()} placeholder="Ask the Academic Bot..." />
        <button onClick={send}>Send</button>
      </div>
    </div>
  );
}
