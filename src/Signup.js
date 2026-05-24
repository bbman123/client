import React, { useState } from 'react';
import { signup } from './api';

export default function Signup({ onSwitch }) {
  const [form, setForm] = useState({
    fullName: '', email: '', password: '', phone: '', occupation: '', profilePicture: null
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = e => {
    const { name, value, files } = e.target;
    setForm(f => ({ ...f, [name]: files ? files[0] : value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => v && data.append(k, v));
    const res = await signup(data);
    if (res.message === 'User registered successfully') {
      setSuccess('Signup successful! You can now log in.');
    } else {
      setError(res.message || 'Signup failed');
    }
  };

  return (
    <div className="auth-container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input name="fullName" placeholder="Full Name" value={form.fullName} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} required />
        <input name="occupation" placeholder="Occupation" value={form.occupation} onChange={handleChange} required />
        <input name="profilePicture" type="file" accept="image/*" onChange={handleChange} />
        <button type="submit">Sign Up</button>
      </form>
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}
      <p>Already a member? <button onClick={onSwitch}>Login</button></p>
    </div>
  );
}
