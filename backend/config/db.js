const mysql = require('mysql2');
require('dotenv').config();

let poolConfig;

// Railway provides MYSQL_URL or DATABASE_URL as a connection string
const connectionUrl = process.env.MYSQL_URL || process.env.DATABASE_URL;

if (connectionUrl) {
    // Parse the connection URL (mysql://user:password@host:port/database)
    try {
        const url = new URL(connectionUrl);
        poolConfig = {
            host: url.hostname,
            user: url.username,
            password: url.password,
            database: url.pathname.replace('/', ''),
            port: parseInt(url.port || '3306'),
            ssl: { rejectUnauthorized: false },
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0,
            connectTimeout: 30000,
        };
        console.log(`Connecting via URL to host: ${url.hostname}`);
    } catch (e) {
        console.error('Failed to parse DB connection URL:', e.message);
        process.exit(1);
    }
} else {
    // Fallback to individual env vars
    poolConfig = {
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'crop_advisor_db',
        port: parseInt(process.env.DB_PORT || '3306'),
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
        connectTimeout: 30000,
    };

    // Add SSL if using Railway host
    if (process.env.DB_HOST?.includes('railway') || process.env.DB_HOST?.includes('rlwy')) {
        poolConfig.ssl = { rejectUnauthorized: false };
    }
}

const pool = mysql.createPool(poolConfig);

pool.getConnection((err, conn) => {
    if (err) {
        console.error('Database connection failed:', err.message);
    } else {
        console.log('Connected to MySQL Database successfully');
        conn.release();
    }
});

module.exports = pool.promise();
