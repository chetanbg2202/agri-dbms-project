import React, { useState, useRef, useEffect } from 'react';
import api from '../api/api';

const DiseaseDetector = () => {
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [scanProgress, setScanProgress] = useState(0);
    const [scanText, setScanText] = useState('');
    const [error, setError] = useState(null);
    
    // Camera state
    const [useCamera, setUseCamera] = useState(false);
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [stream, setStream] = useState(null);

    // Stop camera
    const stopCamera = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
    };

    // Clean up camera on unmount
    useEffect(() => {
        return () => stopCamera();
    }, [stream]);

    const startCamera = async () => {
        setError(null);
        setUseCamera(true);
        setImage(null);
        setPreview(null);
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
            setStream(mediaStream);
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }
        } catch (err) {
            setError("Camera access denied or unavailable.");
            setUseCamera(false);
        }
    };

    const takePhoto = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            
            canvas.toBlob((blob) => {
                const file = new File([blob], `camera_${Date.now()}.jpg`, { type: 'image/jpeg' });
                setImage(file);
                setPreview(URL.createObjectURL(file));
                stopCamera();
                setUseCamera(false);
            }, 'image/jpeg');
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
            setUseCamera(false);
            stopCamera();
        }
    };

    const handleDetect = async () => {
        if (!image) return;
        setLoading(true);
        setError(null);
        setResult(null);
        setScanProgress(0);

        // Simulated AI Scanning Stages
        setScanText('Extracting leaf features...');
        setTimeout(() => { setScanProgress(30); setScanText('Analyzing patterns & discoloration...'); }, 800);
        setTimeout(() => { setScanProgress(60); setScanText('Matching with database models...'); }, 1600);
        setTimeout(() => { setScanProgress(90); setScanText('Finalizing diagnosis...'); }, 2400);

        const formData = new FormData();
        formData.append('image', image);

        try {
            const res = await api.post('/diseases/detect', formData);
            setTimeout(() => {
                setScanProgress(100);
                setResult(res.data);
                setLoading(false);
            }, 3000);
        } catch (err) {
            setLoading(false);
            const errorMessage = err.response?.data?.error || 'Detection failed.';
            setError(errorMessage);
            if (errorMessage === 'cannot detect the disease') {
                alert('cannot detect the disease');
            }
        }
    };

    return (
        <div className="grid gap-1">
            <div className="glass-panel text-center">
                <h2>Disease Scanner <span style={{ color: 'var(--primary)' }}>PRO</span></h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                    Upload or take a clear photo of the infected leaf to run a diagnostic analysis.
                </p>
                
                <div style={{ border: '2px dashed var(--border-color)', borderRadius: '12px', padding: '1rem', marginBottom: '1.5rem', position: 'relative', overflow: 'hidden', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                    {useCamera ? (
                        <>
                            <video ref={videoRef} autoPlay playsInline style={{ width: '100%', maxHeight: '400px', borderRadius: '8px' }}></video>
                            <canvas ref={canvasRef} style={{ display: 'none' }}></canvas>
                            <button onClick={takePhoto} className="btn btn-primary" style={{ marginTop: '1rem', width: '200px', fontSize: '1.2rem', padding: '12px' }}>📸 Snap Photo</button>
                            <button onClick={() => { stopCamera(); setUseCamera(false); }} className="btn btn-danger" style={{ marginTop: '0.5rem', width: '200px' }}>Cancel Camera</button>
                        </>
                    ) : preview ? (
                        <img src={preview} alt="Plant preview" style={{ maxWidth: '100%', maxHeight: '400px', borderRadius: '8px', zIndex: 1, position: 'relative' }} />
                    ) : (
                        <div style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>
                            <img src="/ai_scan.png" alt="AI Scan Overlay" style={{ width: '100%', maxWidth: '250px', margin: '0 auto', opacity: 0.8, borderRadius: '8px' }} />
                            <p style={{ marginTop: '1rem', fontSize: '1.1rem' }}>Awaiting Image Input</p>
                        </div>
                    )}
                </div>

                {!useCamera && (
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '1rem' }}>
                        <button onClick={startCamera} className="btn" style={{ border: '1px solid var(--primary)', color: 'var(--primary)', background: 'transparent' }}>
                            📷 Open Camera
                        </button>
                        <input type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} id="file-upload" />
                        <label htmlFor="file-upload" className="btn btn-secondary" style={{ border: '1px solid var(--border-color)', cursor: 'pointer', margin: 0, padding: '10px 20px', borderRadius: '8px' }}>
                            📁 Upload File
                        </label>
                    </div>
                )}
                
                <div style={{ marginTop: '1rem' }}>
                    <button onClick={handleDetect} className="btn btn-primary" disabled={!image || loading} style={{ width: '100%', padding: '15px', fontSize: '1.1rem' }}>
                        {loading ? 'Processing...' : 'Run Diagnostics'}
                    </button>
                    {error && <p className="error-msg mt-1">{error}</p>}
                </div>

                {loading && (
                    <div style={{ marginTop: '1.5rem', textAlign: 'left' }}>
                        <p style={{ color: '#58a6ff', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>{scanText}</p>
                        <div style={{ width: '100%', backgroundColor: 'var(--border-color)', borderRadius: '8px', height: '10px', overflow: 'hidden' }}>
                            <div style={{ width: `${scanProgress}%`, height: '100%', backgroundColor: '#58a6ff', transition: 'width 0.5s ease' }}></div>
                        </div>
                    </div>
                )}
            </div>

            <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
                <h2>Diagnostic Report</h2>
                {!result ? (
                    <div className="text-center mt-2" style={{ color: 'var(--text-secondary)', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <p>Complete a scan to see your detailed report here.</p>
                    </div>
                ) : (
                    <div style={{ animation: 'fadeIn 0.5s ease-in-out' }}>
                        <div style={{ backgroundColor: 'rgba(46, 160, 67, 0.15)', borderLeft: '4px solid var(--primary)', padding: '1.5rem', borderRadius: '0 8px 8px 0', marginBottom: '1.5rem' }}>
                            <h3 style={{ margin: 0, color: 'var(--primary)', fontSize: '1.6rem' }}>{result.disease} Detected</h3>
                            <p style={{ margin: '0.5rem 0 0', fontSize: '1rem', fontWeight: '500' }}>Confidence Score: {result.confidence}%</p>
                        </div>
                        
                        <div style={{ marginBottom: '1.5rem', padding: '1rem', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}>
                            <h4 style={{ marginBottom: '0.5rem', color: '#c9d1d9' }}>🔍 Symptoms & Causes</h4>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>{result.causes}</p>
                        </div>

                        <div style={{ padding: '1rem', backgroundColor: 'rgba(88, 166, 255, 0.05)', border: '1px solid rgba(88, 166, 255, 0.2)', borderRadius: '8px' }}>
                            <h4 style={{ marginBottom: '0.5rem', color: '#58a6ff' }}>💊 Recommended Treatment</h4>
                            <p style={{ color: 'var(--text-primary)', fontSize: '0.95rem', lineHeight: '1.6' }}>{result.treatment}</p>
                        </div>
                        
                        <div className="mt-2 text-center" style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '600', padding: '10px', background: 'rgba(46, 160, 67, 0.1)', borderRadius: '6px' }}>
                            ✓ Report encrypted and securely saved to your history dashboard.
                        </div>
                    </div>
                )}
            </div>
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default DiseaseDetector;
