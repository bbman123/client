const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export async function login(name, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, password })
  });
  return res.json();
}

export async function signup(formData) {
  const res = await fetch(`${API_BASE}/auth/signup`, {
    method: 'POST',
    body: formData
  });
  return res.json();
}

export async function getUsers(token) {
  const res = await fetch(`${API_BASE}/users`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return res.json();
}

export async function updateUser(id, data, token) {
  const res = await fetch(`${API_BASE}/users/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function getNews() {
  const res = await fetch(`${API_BASE}/news`);
  return res.json();
}

export async function postNews(data, token) {
  const res = await fetch(`${API_BASE}/news`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });
  return res.json();
}
