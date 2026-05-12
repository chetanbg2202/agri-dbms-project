import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.error || 'Login failed');
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '4rem auto' }} className="glass-panel">
            <h2 className="text-center">Welcome Back</h2>
            {error && <div className="error-msg text-center">{error}</div>}
            
            <form onSubmit={handleSubmit} className="mt-1">
                <label>Email</label>
                <input 
                    type="email" 
                    value={email} 
                    onChange={e => setEmail(e.target.value)} 
                    required 
                    placeholder="Enter your email"
                />
                
                <label>Password</label>
                <input 
                    type="password" 
                    value={password} 
                    onChange={e => setPassword(e.target.value)} 
                    required 
                    placeholder="Enter your password"
                />
                
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem' }}>
                    Login
                </button>
            </form>
            <p className="text-center mt-1" style={{ fontSize: '0.9rem' }}>
                Don't have an account? <Link to="/register" style={{ color: 'var(--primary)' }}>Sign up</Link>
            </p>
        </div>
    );
};

export default Login;
