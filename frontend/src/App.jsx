import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CropSuggestor from './pages/CropSuggestor';
import DiseaseDetector from './pages/DiseaseDetector';
import AdminPanel from './pages/AdminPanel';

// Protected Route Component
const ProtectedRoute = ({ children, requireAdmin }) => {
    const { user, loading } = React.useContext(AuthContext);
    
    if (loading) return <div>Loading...</div>;
    if (!user) return <Navigate to="/login" />;
    if (requireAdmin && user.role !== 'admin') return <Navigate to="/" />;
    
    return children;
};

const App = () => {
    return (
        <AuthProvider>
            <Router>
                <div className="app-container">
                    <Navbar />
                    <div className="main-content">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/suggest" element={<CropSuggestor />} />
                            
                            <Route path="/dashboard" element={
                                <ProtectedRoute>
                                    <Dashboard />
                                </ProtectedRoute>
                            } />
                            
                            <Route path="/detect" element={
                                <ProtectedRoute>
                                    <DiseaseDetector />
                                </ProtectedRoute>
                            } />
                            
                            <Route path="/admin" element={
                                <ProtectedRoute requireAdmin={true}>
                                    <AdminPanel />
                                </ProtectedRoute>
                            } />
                        </Routes>
                    </div>
                </div>
            </Router>
        </AuthProvider>
    );
};

export default App;
