import React, { useState, useEffect, useContext } from 'react';
import api from '../api/api';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await api.get('/diseases/history');
                setHistory(res.data);
            } catch (err) {
                console.error("Failed to fetch history");
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, []);

    if (loading) return <div className="text-center mt-2">Loading dashboard...</div>;

    return (
        <div>
            <h2>Welcome back, <span style={{ color: 'var(--primary)' }}>{user.name}</span>!</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Here is your recent disease detection history.</p>

            <div className="glass-panel">
                <h3>Disease Reports</h3>
                {history.length === 0 ? (
                    <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>No history found. Go to Detect Disease to test a plant.</p>
                ) : (
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Image</th>
                                    <th>Disease</th>
                                    <th>Treatment</th>
                                </tr>
                            </thead>
                            <tbody>
                                {history.map(report => (
                                    <tr key={report.id}>
                                        <td>{new Date(report.created_at).toLocaleDateString()}</td>
                                        <td>
                                            <img src={`${import.meta.env.VITE_BACKEND_URL || ''}${report.image_url}`} alt="Plant" style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} onError={(e) => e.target.style.display='none'} />
                                        </td>
                                        <td style={{ fontWeight: '500', color: 'var(--danger)' }}>{report.disease_name}</td>
                                        <td style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{report.recommendation}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
