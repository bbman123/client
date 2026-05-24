import React, { useState, useContext } from 'react';
import { login } from './api';
import { AuthContext } from './AuthContext';

export default function Login({ onSwitch }) {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login: doLogin } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await login(name, password);
    if (res.token) {
      doLogin(res.user || { fullName: name }, res.token, res.isAdmin);
    } else {
      setError(res.message || 'Login failed');
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
        <button type="submit">Login</button>
      </form>
      {error && <div className="error">{error}</div>}
      <p>Not a member? <button onClick={onSwitch}>Sign up</button></p>
    </div>
  );
}
