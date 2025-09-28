import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
// @ts-ignore
import { useAuth } from '../contexts/AuthContext.jsx';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    const result = await login(email, password);
    
    if (result.success) {
      navigate('/');
    } else {
      setMessage(result.message || 'Login failed');
    }
    
    setIsLoading(false);
  };

  return (
    <div className="auth-container" style={{ maxWidth: '400px', margin: '2rem auto', padding: '2rem' }}>
      <h1 className="text-3xl font-bold text-center mb-8">Login</h1>
      
      {message && (
        <div className="mb-4 p-3 rounded" style={{ 
          backgroundColor: 'var(--error)', 
          color: 'var(--background)',
          textAlign: 'center' 
        }}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="input-login">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
            placeholder="Enter your email"
          />
        </div>

        <div className="input-login">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
            placeholder="Enter your password"
          />
        </div>

        <div className="input-login">
          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </div>
      </form>

      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
        <p style={{ color: 'var(--on-background-grey)' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};