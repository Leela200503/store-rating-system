import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import ChangePassword from '../components/ChangePassword';

const OwnerDashboard: React.FC = () => {
  const { token, logout, user } = useAuth();
  const [dashboardData, setDashboardData] = useState<any[]>([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.get('http://localhost:5000/api/owner/dashboard', config);
      setDashboardData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Owner Dashboard - {user?.name}</h2>
        <button onClick={logout} className="btn btn-primary" style={{ backgroundColor: 'var(--error-color)' }}>Logout</button>
      </div>

      <ChangePassword />

      {dashboardData.length === 0 ? (
        <div className="card">
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>You don't own any stores yet.</p>
        </div>
      ) : (
        dashboardData.map(store => (
          <div key={store.storeId} className="card" style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ margin: 0 }}>{store.storeName}</h3>
              <div style={{ padding: '0.5rem 1rem', backgroundColor: '#fef3c7', borderRadius: '8px', color: '#92400e', fontWeight: 'bold' }}>
                Average Rating: {store.averageRating ? store.averageRating.toFixed(1) : 'No Ratings'}
              </div>
            </div>

            <h4 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Users who rated your store:</h4>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>User Name</th>
                    <th>Email</th>
                    <th>Rating Given</th>
                  </tr>
                </thead>
                <tbody>
                  {store.ratings.map((r: any) => (
                    <tr key={r.id}>
                      <td>{r.name}</td>
                      <td>{r.email}</td>
                      <td><span style={{ color: '#fbbf24', fontWeight: 'bold' }}>★ {r.score}</span></td>
                    </tr>
                  ))}
                  {store.ratings.length === 0 && (
                    <tr>
                      <td colSpan={3} style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>No ratings received yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default OwnerDashboard;
