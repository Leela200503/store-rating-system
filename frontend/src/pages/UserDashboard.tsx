import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import ChangePassword from '../components/ChangePassword';

const UserDashboard: React.FC = () => {
  const { token, logout, user } = useAuth();
  const [stores, setStores] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.get('http://localhost:5000/api/stores', config);
      setStores(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRate = async (storeId: string, score: number) => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post(`http://localhost:5000/api/stores/${storeId}/ratings`, { score }, config);
      fetchStores();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredStores = stores.filter(store => 
    store.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    store.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Welcome, {user?.name}</h2>
        <button onClick={logout} className="btn btn-primary" style={{ backgroundColor: 'var(--error-color)' }}>Logout</button>
      </div>

      <ChangePassword />

      <div className="card" style={{ marginBottom: '2rem' }}>
        <input 
          type="text" 
          className="input-field" 
          placeholder="Search stores by name or address..." 
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1rem' }}>Available Stores</h3>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Store Name</th>
                <th>Address</th>
                <th>Overall Rating</th>
                <th>Your Rating</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStores.map(store => (
                <tr key={store.id}>
                  <td><strong>{store.name}</strong></td>
                  <td>{store.address}</td>
                  <td>
                    {store.overallRating ? (
                      <span style={{ color: '#fbbf24', fontWeight: 'bold' }}>★ {store.overallRating.toFixed(1)}</span>
                    ) : (
                      <span style={{ color: 'var(--text-secondary)' }}>Unrated</span>
                    )}
                  </td>
                  <td>{store.userRating || '-'}</td>
                  <td>
                    <select 
                      className="input-field" 
                      style={{ width: 'auto', display: 'inline-block', padding: '0.25rem', backgroundColor: '#f9fafb' }}
                      value={store.userRating || ''}
                      onChange={(e) => handleRate(store.id, parseInt(e.target.value))}
                    >
                      <option value="" disabled>Rate store...</option>
                      {[1, 2, 3, 4, 5].map(num => (
                        <option key={num} value={num}>{num} Star{num > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {filteredStores.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>No stores found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
