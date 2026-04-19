import { useState } from 'react';
import API from '../api/api';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async () => {
    await API.post('/contacts', form);
    alert("Submitted");
  };

  return (
    <div>
      <h1>Contact Us</h1>
      <input placeholder="Name" onChange={e => setForm({...form, name:e.target.value})} />
      <input placeholder="Email" onChange={e => setForm({...form, email:e.target.value})} />
      <textarea onChange={e => setForm({...form, message:e.target.value})}></textarea>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}