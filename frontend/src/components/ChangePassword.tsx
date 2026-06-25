import React, { useState } from 'react';

import axios from 'axios';

import { useAuth } from '../context/AuthContext';

const ChangePassword: React.FC = () => {
  const { token } = useAuth();
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post('http://localhost:5000/api/auth/update-password', { password }, config);
      setMessage('Password updated successfully!');
      setPassword('');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to update password');
    }
  };

  return (
    <div className="card" style={{ marginBottom: '2rem' }}>
      <h3 style={{ marginBottom: '1rem' }}>Update Password</h3>
      {message && <div style={{ color: 'var(--success-color)', marginBottom: '1rem', padding: '0.5rem', backgroundColor: '#d1fae5', borderRadius: '4px', fontWeight: 500 }}>{message}</div>}
      {error && <div className="error-text" style={{ marginBottom: '1rem', padding: '0.5rem', backgroundColor: '#fee2e2', borderRadius: '4px' }}>{error}</div>}
      <form onSubmit={handleUpdate} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <input 
          type="password" 
          className="input-field" 
          style={{ maxWidth: '350px', margin: 0 }} 
          placeholder="New Password (8-16 chars, 1 upper, 1 special)" 
          value={password} 
          onChange={e => setPassword(e.target.value)} 
          required 
          minLength={8} 
          maxLength={16} 
          pattern="^(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).*$" 
          title="Must contain at least one uppercase letter and one special character"
        />
        <button type="submit" className="btn btn-primary" style={{ margin: 0, whiteSpace: 'nowrap' }}>Change Password</button>
      </form>
    </div>
  );
};

export default ChangePassword;
