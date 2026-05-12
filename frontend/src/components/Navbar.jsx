import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Sprout, Menu, X } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        logout();
        setIsOpen(false);
        navigate('/');
    };

    const closeMenu = () => setIsOpen(false);

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand" onClick={closeMenu}>
                <Sprout size={28} color="var(--primary)" />
                Smart Crop Advisor
            </Link>
            
            <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

            <div className={`navbar-links ${isOpen ? 'active' : ''}`}>
                <Link to="/" onClick={closeMenu}>Home</Link>
                <Link to="/suggest" onClick={closeMenu}>Suggest Crop</Link>
                
                {user ? (
                    <>
                        <Link to="/detect" onClick={closeMenu}>Detect Disease</Link>
                        <Link to="/dashboard" onClick={closeMenu}>Dashboard</Link>
                        {user.role === 'admin' && (
                            <Link to="/admin" style={{ color: 'var(--primary)' }} onClick={closeMenu}>Admin</Link>
                        )}
                        <button onClick={handleLogout} className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '0.9rem' }}>
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" onClick={closeMenu}>Login</Link>
                        <Link to="/register" className="btn btn-primary" style={{ color: 'white' }} onClick={closeMenu}>Sign Up</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
