import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { getNews } from './api';

export default function Dashboard() {
  const { user, isAdmin } = useContext(AuthContext);
  const [news, setNews] = useState([]);

  useEffect(() => {
    getNews().then(setNews);
  }, []);

  return (
    <div className="dashboard-container">
      <h2>Welcome, {user?.fullName || 'Admin'}!</h2>
      <section>
        <h3>Family History</h3>
        <p>The "adsaude great family" has a rich history. (Add your family story here!)</p>
      </section>
      <section>
        <h3>Family News</h3>
        {news.length === 0 ? <p>No news yet.</p> : (
          <ul>
            {news.map(n => (
              <li key={n._id}><b>{n.title}</b>: {n.content} <i>({new Date(n.createdAt).toLocaleString()})</i></li>
            ))}
          </ul>
        )}
      </section>
      {isAdmin && <a href="#/admin">Go to Admin Panel</a>}
    </div>
  );
}
