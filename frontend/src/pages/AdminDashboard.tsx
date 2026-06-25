import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import ChangePassword from '../components/ChangePassword';

const AdminDashboard: React.FC = () => {
  const { token, logout } = useAuth();
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [users, setUsers] = useState<any[]>([]);
  const [stores, setStores] = useState<any[]>([]);

  // Form states
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', address: '', role: 'NORMAL_USER' });
  const [newStore, setNewStore] = useState({ name: '', email: '', address: '', ownerId: '' });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const [statsRes, usersRes, storesRes] = await Promise.all([
        axios.get('http://localhost:5000/api/admin/dashboard', config),
        axios.get('http://localhost:5000/api/admin/users', config),
        axios.get('http://localhost:5000/api/admin/stores', config)
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setStores(storesRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post('http://localhost:5000/api/admin/users', newUser, config);
      setNewUser({ name: '', email: '', password: '', address: '', role: 'NORMAL_USER' });
      fetchDashboardData();
      alert('User added successfully!');
    } catch (err: any) {
      alert('Failed to add user: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleAddStore = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post('http://localhost:5000/api/admin/stores', newStore, config);
      setNewStore({ name: '', email: '', address: '', ownerId: '' });
      fetchDashboardData();
      alert('Store added successfully!');
    } catch (err: any) {
      alert('Failed to add store: ' + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>System Admin Dashboard</h2>
        <button onClick={logout} className="btn btn-primary" style={{ backgroundColor: 'var(--error-color)' }}>Logout</button>
      </div>

      <ChangePassword />
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <div className="card">
          <h3 style={{ margin: 0, color: 'var(--text-secondary)' }}>Total Users</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: '0.5rem 0 0 0' }}>{stats.totalUsers}</p>
        </div>
        <div className="card">
          <h3 style={{ margin: 0, color: 'var(--text-secondary)' }}>Total Stores</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: '0.5rem 0 0 0' }}>{stats.totalStores}</p>
        </div>
        <div className="card">
          <h3 style={{ margin: 0, color: 'var(--text-secondary)' }}>Total Ratings</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: 'bold', margin: '0.5rem 0 0 0' }}>{stats.totalRatings}</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>Add New User</h3>
          <form onSubmit={handleAddUser}>
            <input className="input-field" style={{ marginBottom: '0.5rem' }} placeholder="Name (min 20 chars)" value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} required minLength={20} maxLength={60} />
            <input className="input-field" type="email" style={{ marginBottom: '0.5rem' }} placeholder="Email" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} required />
            <input className="input-field" type="password" style={{ marginBottom: '0.5rem' }} placeholder="Password (8-16 chars, 1 uppercase, 1 special)" value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} required pattern="^(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).*$" title="Must contain at least one uppercase letter and one special character" />
            <input className="input-field" style={{ marginBottom: '0.5rem' }} placeholder="Address" value={newUser.address} onChange={e => setNewUser({...newUser, address: e.target.value})} required maxLength={400} />
            <select className="input-field" style={{ marginBottom: '1rem' }} value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})}>
              <option value="NORMAL_USER">Normal User</option>
              <option value="STORE_OWNER">Store Owner</option>
              <option value="SYSTEM_ADMIN">System Admin</option>
            </select>
            <button type="submit" className="btn btn-primary">Create User</button>
          </form>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>Add New Store</h3>
          <form onSubmit={handleAddStore}>
            <input className="input-field" style={{ marginBottom: '0.5rem' }} placeholder="Store Name" value={newStore.name} onChange={e => setNewStore({...newStore, name: e.target.value})} required />
            <input className="input-field" type="email" style={{ marginBottom: '0.5rem' }} placeholder="Store Email" value={newStore.email} onChange={e => setNewStore({...newStore, email: e.target.value})} required />
            <input className="input-field" style={{ marginBottom: '0.5rem' }} placeholder="Store Address" value={newStore.address} onChange={e => setNewStore({...newStore, address: e.target.value})} required />
            <select className="input-field" style={{ marginBottom: '1rem' }} value={newStore.ownerId} onChange={e => setNewStore({...newStore, ownerId: e.target.value})} required>
              <option value="" disabled>Select Store Owner</option>
              {users.filter(u => u.role === 'STORE_OWNER').map(owner => (
                <option key={owner.id} value={owner.id}>{owner.name} ({owner.email})</option>
              ))}
            </select>
            <button type="submit" className="btn btn-primary">Create Store</button>
          </form>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>Registered Users</h3>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Address</th>
                <th>Avg Store Rating</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <span style={{ padding: '0.25rem 0.5rem', borderRadius: '999px', fontSize: '0.75rem', backgroundColor: '#e0e7ff', color: '#4338ca', fontWeight: 500 }}>
                      {u.role}
                    </span>
                  </td>
                  <td>{u.address}</td>
                  <td>{u.rating !== null ? u.rating.toFixed(1) : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1rem' }}>Registered Stores</h3>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Address</th>
                <th>Rating</th>
              </tr>
            </thead>
            <tbody>
              {stores.map(s => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.address}</td>
                  <td>{s.rating ? s.rating.toFixed(1) : 'No Ratings'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
