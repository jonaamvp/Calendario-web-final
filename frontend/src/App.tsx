import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token')||'');
  const [user, setUser] = useState('');
  const [events, setEvents] = useState<any[]>([]);
  const [form, setForm] = useState({title:'', description:'', startISO:'', endISO:''});

  useEffect(() => {
    if (token) fetchEvents();
  }, [token]);

  async function register() {
    const username = prompt('username')||'user';
    const password = prompt('password')||'pass';
    await axios.post(API + '/api/auth/register', { username, password });
    alert('registered, now login');
  }

  async function login() {
    const username = prompt('username')||'user';
    const password = prompt('password')||'pass';
    const r = await axios.post(API + '/api/auth/login', { username, password });
    setToken(r.data.token);
    localStorage.setItem('token', r.data.token);
  }

  async function fetchEvents() {
    const r = await axios.get(API + '/api/events', { headers: { Authorization: 'Bearer ' + token }});
    setEvents(r.data);
  }

  async function createEvent(e:any) {
    e.preventDefault();
    await axios.post(API + '/api/events', form, { headers: { Authorization: 'Bearer ' + token }});
    setForm({title:'', description:'', startISO:'', endISO:''});
    fetchEvents();
  }

  async function remove(id:number) {
    await axios.delete(API + '/api/events/' + id, { headers: { Authorization: 'Bearer ' + token }});
    fetchEvents();
  }

  return (
    <div style={{padding:20, fontFamily:'Arial'}}>
      <h1>Calendario final</h1>
      {!token ? (
        <div>
          <button onClick={register}>Register</button>
          <button onClick={login}>Login</button>
        </div>
      ) : (
        <div>
          <button onClick={() => { localStorage.removeItem('token'); setToken(''); setEvents([]);}}>Logout</button>
          <h2>Crear evento</h2>
          <form onSubmit={createEvent}>
            <input placeholder='title' value={form.title} onChange={e=>setForm({...form, title:e.target.value})} /><br/>
            <input placeholder='description' value={form.description} onChange={e=>setForm({...form, description:e.target.value})} /><br/>
            <input placeholder='startISO' value={form.startISO} onChange={e=>setForm({...form, startISO:e.target.value})} /><br/>
            <input placeholder='endISO' value={form.endISO} onChange={e=>setForm({...form, endISO:e.target.value})} /><br/>
            <button type='submit'>Crear</button>
          </form>

          <h2>Eventos</h2>
          {events.map(ev => (
            <div key={ev.id} style={{border:'1px solid #ccc', padding:10, margin:8}}>
              <strong>{ev.title}</strong>
              <p>{ev.description}</p>
              <small>{ev.startISO} → {ev.endISO}</small><br/>
              <button onClick={()=>remove(ev.id)}>Eliminar</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
