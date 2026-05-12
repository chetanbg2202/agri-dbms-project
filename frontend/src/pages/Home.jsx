import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="home-container" style={{ textAlign: 'center', marginTop: '4rem' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                Cultivate Smarter with <span style={{ color: 'var(--primary)' }}>AI</span>
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2rem' }}>
                Get data-driven crop recommendations based on your soil and local climate, and detect plant diseases instantly with our advanced detection tool.
            </p>
            
            <div className="flex gap-1" style={{ justifyContent: 'center' }}>
                <Link to="/suggest" className="btn btn-primary" style={{ padding: '15px 30px', fontSize: '1.1rem' }}>
                    Find Suitable Crops
                </Link>
                <Link to="/detect" className="btn glass-panel" style={{ padding: '15px 30px', fontSize: '1.1rem', backgroundColor: 'rgba(255,255,255,0.05)' }}>
                    Detect Disease
                </Link>
            </div>
            
            <div className="grid mt-2" style={{ marginTop: '5rem', textAlign: 'left' }}>
                <div className="glass-panel">
                    <h3>🌱 Crop Suggestion</h3>
                    <p>Input your soil type, temperature, and humidity to discover the most profitable and suitable crops for your land.</p>
                </div>
                <div className="glass-panel">
                    <h3>📸 Disease Detection</h3>
                    <p>Upload a photo of a sick plant and our AI will identify the disease and provide organic and chemical treatments.</p>
                </div>
                <div className="glass-panel">
                    <h3>📊 Track History</h3>
                    <p>Keep a detailed log of your searches and disease reports in your personal dashboard for future reference.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
