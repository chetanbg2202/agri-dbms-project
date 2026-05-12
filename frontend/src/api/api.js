import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api',
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// --- MOCK API FALLBACK FOR VERCEL DEMO ---
// If the backend is not connected (no VITE_API_URL), we simulate the API responses
// so the final link works beautifully for demonstration.
const isDemoMode = !import.meta.env.VITE_API_URL;

if (isDemoMode) {
    console.warn("Running in DEMO MODE. Simulating backend responses.");
    
    const originalPost = api.post;
    api.post = async (url, data, config) => {
        await new Promise(resolve => setTimeout(resolve, 800)); // Simulate network
        
        if (url === '/auth/login' || url === '/auth/register') {
            const email = data?.email || 'demo@example.com';
            return { data: { token: 'mock-token', user: { id: 1, name: 'Demo User', email, role: 'user' } } };
        }
        
        if (url === '/crops/suggest') {
            return {
                data: [
                    { id: 1, name: 'Wheat', description: 'A resilient crop ideal for the provided conditions.', min_temp: 15, max_temp: 25, min_humidity: 40, max_humidity: 60, rainfall_info: 'Moderate' },
                    { id: 2, name: 'Corn', description: 'Requires good sunlight and loamy soil.', min_temp: 20, max_temp: 30, min_humidity: 50, max_humidity: 70, rainfall_info: 'Moderate to High' }
                ]
            };
        }
        
        if (url === '/diseases/detect') {
            const report = {
                id: Date.now(),
                disease_name: 'Leaf Blight',
                recommendation: 'Apply appropriate fungicide and ensure proper plant spacing for airflow.',
                created_at: new Date().toISOString(),
                image_url: ''
            };
            
            // Save to mock history in localStorage
            const existingHistory = JSON.parse(localStorage.getItem('mockHistory') || '[]');
            existingHistory.unshift(report);
            localStorage.setItem('mockHistory', JSON.stringify(existingHistory));

            return {
                data: {
                    message: 'Disease detected successfully',
                    confidence: 94,
                    disease: 'Leaf Blight',
                    causes: 'Fungal infection caused by prolonged moisture on leaves.',
                    treatment: 'Apply appropriate fungicide and ensure proper plant spacing for airflow.',
                    image_url: ''
                }
            };
        }

        return originalPost.call(api, url, data, config);
    };

    const originalGet = api.get;
    api.get = async (url, config) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        if (url === '/diseases/history') {
            const history = JSON.parse(localStorage.getItem('mockHistory') || '[]');
            return { data: history };
        }
        return originalGet.call(api, url, config);
    };
}

export default api;
