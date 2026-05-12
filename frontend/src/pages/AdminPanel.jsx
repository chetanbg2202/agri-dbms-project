import React, { useState, useEffect } from 'react';
import api from '../api/api';

const AdminPanel = () => {
    const [users, setUsers] = useState([]);
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    // New crop state
    const [newCrop, setNewCrop] = useState({
        name: '', soil_type: 'Loamy', min_temp: '', max_temp: '', 
        min_humidity: '', max_humidity: '', rainfall_info: '', description: ''
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [usersRes, reportsRes] = await Promise.all([
                api.get('/admin/users'),
                api.get('/admin/reports')
            ]);
            setUsers(usersRes.data);
            setReports(reportsRes.data);
        } catch (err) {
            console.error("Admin fetch error", err);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteUser = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) return;
        try {
            await api.delete(`/admin/users/${id}`);
            fetchData();
        } catch (err) {
            alert("Error deleting user");
        }
    };

    const handleAddCrop = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/crops', newCrop);
            alert("Crop added successfully!");
            setNewCrop({ name: '', soil_type: 'Loamy', min_temp: '', max_temp: '', min_humidity: '', max_humidity: '', rainfall_info: '', description: '' });
        } catch (err) {
            alert("Error adding crop");
        }
    };

    if (loading) return <div className="text-center mt-2">Loading Admin Panel...</div>;

    return (
        <div>
            <h2>Admin <span style={{ color: 'var(--primary)' }}>Panel</span></h2>
            
            <div className="grid mt-2" style={{ gridTemplateColumns: 'minmax(300px, 1fr) 2fr' }}>
                {/* Users List */}
                <div className="glass-panel">
                    <h3>Registered Users</h3>
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Role</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(u => (
                                    <tr key={u.id}>
                                        <td>{u.id}</td>
                                        <td>{u.name}</td>
                                        <td>{u.role}</td>
                                        <td>
                                            {u.role !== 'admin' && (
                                                <button onClick={() => handleDeleteUser(u.id)} className="btn btn-danger" style={{ padding: '4px 8px', fontSize: '0.8rem' }}>Delete</button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Add Crop Form */}
                <div className="glass-panel">
                    <h3>Add New Crop</h3>
                    <form onSubmit={handleAddCrop} className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
                        <div>
                            <label>Crop Name</label>
                            <input type="text" value={newCrop.name} onChange={e => setNewCrop({...newCrop, name: e.target.value})} required />
                        </div>
                        <div>
                            <label>Soil Type</label>
                            <select value={newCrop.soil_type} onChange={e => setNewCrop({...newCrop, soil_type: e.target.value})} required>
                                <option value="Loamy">Loamy</option>
                                <option value="Clay">Clay</option>
                                <option value="Sandy">Sandy</option>
                                <option value="Black">Black</option>
                            </select>
                        </div>
                        <div>
                            <label>Min Temp (°C)</label>
                            <input type="number" step="0.1" value={newCrop.min_temp} onChange={e => setNewCrop({...newCrop, min_temp: e.target.value})} required />
                        </div>
                        <div>
                            <label>Max Temp (°C)</label>
                            <input type="number" step="0.1" value={newCrop.max_temp} onChange={e => setNewCrop({...newCrop, max_temp: e.target.value})} required />
                        </div>
                        <div>
                            <label>Min Humidity (%)</label>
                            <input type="number" step="0.1" value={newCrop.min_humidity} onChange={e => setNewCrop({...newCrop, min_humidity: e.target.value})} required />
                        </div>
                        <div>
                            <label>Max Humidity (%)</label>
                            <input type="number" step="0.1" value={newCrop.max_humidity} onChange={e => setNewCrop({...newCrop, max_humidity: e.target.value})} required />
                        </div>
                        <div style={{ gridColumn: '1 / -1' }}>
                            <label>Rainfall Requirements</label>
                            <input type="text" value={newCrop.rainfall_info} onChange={e => setNewCrop({...newCrop, rainfall_info: e.target.value})} required placeholder="e.g., High, Moderate, Low" />
                        </div>
                        <div style={{ gridColumn: '1 / -1' }}>
                            <label>Description</label>
                            <textarea value={newCrop.description} onChange={e => setNewCrop({...newCrop, description: e.target.value})} required rows="2" />
                        </div>
                        <div style={{ gridColumn: '1 / -1' }}>
                            <button type="submit" className="btn btn-primary mt-1" style={{ width: '100%' }}>Add Crop to Database</button>
                        </div>
                    </form>
                </div>
            </div>

            {/* System Reports */}
            <div className="glass-panel mt-2">
                <h3>System Disease Reports</h3>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>User</th>
                                <th>Disease Detected</th>
                                <th>Image Link</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reports.map(r => (
                                <tr key={r.id}>
                                    <td>{new Date(r.created_at).toLocaleDateString()}</td>
                                    <td>{r.user_name}</td>
                                    <td style={{ color: 'var(--danger)' }}>{r.disease_name}</td>
                                    <td><a href={`http://localhost:5000${r.image_url}`} target="_blank" rel="noreferrer" style={{ color: '#58a6ff' }}>View Image</a></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;
