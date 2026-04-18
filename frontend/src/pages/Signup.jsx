import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const nav = useNavigate();

  const handle = async e => {
    e.preventDefault();
    try {
      await api.post('/auth/signup', form);
      toast.success('Account created! Please login.');
      nav('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>🍕 Zomato Clone</h2>
        <h3>Create your account</h3>
        <form onSubmit={handle}>
          {['name','email','phone','password'].map(f => (
            <input key={f} placeholder={f.charAt(0).toUpperCase()+f.slice(1)}
              type={f === 'password' ? 'password' : 'text'}
              value={form[f]} onChange={e => setForm({...form, [f]: e.target.value})} required />
          ))}
          <button type="submit">Sign Up</button>
        </form>
        <p>Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}