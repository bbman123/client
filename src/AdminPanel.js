import React, { useEffect, useState, useContext } from 'react';
import { getUsers, updateUser, postNews } from './api';
import { AuthContext } from './AuthContext';

export default function AdminPanel() {
  const { token } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [editing, setEditing] = useState(null);
  const [editData, setEditData] = useState({});
  const [news, setNews] = useState({ title: '', content: '' });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    getUsers(token).then(setUsers);
  }, [token]);

  const handleEdit = (user) => {
    setEditing(user._id);
    setEditData(user);
  };

  const handleSave = async () => {
    await updateUser(editing, editData, token);
    setEditing(null);
    setUsers(await getUsers(token));
    setMsg('User updated!');
  };

  const handleNews = async (e) => {
    e.preventDefault();
    await postNews(news, token);
    setNews({ title: '', content: '' });
    setMsg('News posted!');
  };

  return (
    <div className="admin-panel">
      <h2>Admin Panel</h2>
      {msg && <div className="success">{msg}</div>}
      <section>
        <h3>Edit Members</h3>
        <ul>
          {users.map(u => (
            <li key={u._id}>
              {editing === u._id ? (
                <>
                  <input value={editData.fullName} onChange={e => setEditData({ ...editData, fullName: e.target.value })} />
                  <input value={editData.email} onChange={e => setEditData({ ...editData, email: e.target.value })} />
                  <input value={editData.phone} onChange={e => setEditData({ ...editData, phone: e.target.value })} />
                  <input value={editData.occupation} onChange={e => setEditData({ ...editData, occupation: e.target.value })} />
                  <button onClick={handleSave}>Save</button>
                  <button onClick={() => setEditing(null)}>Cancel</button>
                </>
              ) : (
                <>
                  {u.fullName} ({u.email}, {u.phone}, {u.occupation})
                  <button onClick={() => handleEdit(u)}>Edit</button>
                </>
              )}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h3>Post News</h3>
        <form onSubmit={handleNews}>
          <input placeholder="Title" value={news.title} onChange={e => setNews({ ...news, title: e.target.value })} required />
          <textarea placeholder="Content" value={news.content} onChange={e => setNews({ ...news, content: e.target.value })} required />
          <button type="submit">Post</button>
        </form>
      </section>
    </div>
  );
}
