import React, { useState } from 'react';
import api from '../api/api';

const CropSuggestor = () => {
    const [temp, setTemp] = useState('');
    const [humidity, setHumidity] = useState('');
    const [soilType, setSoilType] = useState('Loamy');
    const [suggestions, setSuggestions] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSuggest = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const res = await api.post('/crops/suggest', {
                temp: parseFloat(temp),
                humidity: parseFloat(humidity),
                soil_type: soilType
            });
            setSuggestions(res.data);
        } catch (err) {
            setError('Failed to fetch suggestions. Ensure inputs are valid.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="grid gap-1">
            <div className="glass-panel">
                <h2>Crop Suggestor</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                    Enter your field's environmental conditions to find the optimal crops to plant.
                </p>
                <form onSubmit={handleSuggest}>
                    <label>Temperature (°C)</label>
                    <input 
                        type="number" 
                        step="0.1" 
                        value={temp} 
                        onChange={(e) => setTemp(e.target.value)} 
                        required 
                        placeholder="e.g., 25.5"
                    />

                    <label>Humidity (%)</label>
                    <input 
                        type="number" 
                        step="0.1" 
                        value={humidity} 
                        onChange={(e) => setHumidity(e.target.value)} 
                        required 
                        placeholder="e.g., 60.0"
                    />

                    <label>Soil Type</label>
                    <select value={soilType} onChange={(e) => setSoilType(e.target.value)} required>
                        <option value="Loamy">Loamy</option>
                        <option value="Clay">Clay</option>
                        <option value="Sandy">Sandy</option>
                        <option value="Black">Black</option>
                    </select>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem' }} disabled={loading}>
                        {loading ? 'Analyzing Data...' : 'Get Recommendations'}
                    </button>
                    {error && <p className="error-msg text-center mt-1">{error}</p>}
                </form>
            </div>

            <div className="glass-panel">
                <h2>Recommended Crops</h2>
                {!suggestions && <p style={{ color: 'var(--text-secondary)' }}>Awaiting your inputs...</p>}
                {suggestions && suggestions.length === 0 && (
                    <p style={{ color: 'var(--text-secondary)' }}>No crops found for these specific conditions. Try adjusting the parameters.</p>
                )}
                {suggestions && suggestions.length > 0 && (
                    <div className="grid" style={{ gridTemplateColumns: '1fr', gap: '1rem' }}>
                        {suggestions.map((crop) => (
                            <div key={crop.id} style={{ border: '1px solid var(--border-color)', padding: '15px', borderRadius: '8px', background: 'rgba(255,255,255,0.02)' }}>
                                <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem' }}>{crop.name}</h3>
                                <p style={{ margin: '0 0 0.5rem', fontSize: '0.9rem' }}>{crop.description}</p>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                    <strong>Ideal Temp:</strong> {crop.min_temp}°C - {crop.max_temp}°C <br/>
                                    <strong>Ideal Humidity:</strong> {crop.min_humidity}% - {crop.max_humidity}% <br/>
                                    <strong>Rainfall Dependency:</strong> {crop.rainfall_info}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CropSuggestor;
