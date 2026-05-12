CREATE DATABASE IF NOT EXISTS crop_advisor_db;
USE crop_advisor_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS crops (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    soil_type VARCHAR(255) NOT NULL,
    min_temp FLOAT NOT NULL,
    max_temp FLOAT NOT NULL,
    min_humidity FLOAT NOT NULL,
    max_humidity FLOAT NOT NULL,
    rainfall_info VARCHAR(255),
    description TEXT
);

CREATE TABLE IF NOT EXISTS diseases (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    symptoms TEXT,
    treatment TEXT
);

CREATE TABLE IF NOT EXISTS reports (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    disease_name VARCHAR(255),
    diagnosis TEXT,
    recommendation TEXT,
    image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Mock Data Insertion
INSERT IGNORE INTO users (id, name, email, password, role) VALUES 
(1, 'Admin', 'admin@example.com', '$2a$10$7qMlywO3vFzjM/TIfZ.yEu4.jP/b/W30S6fDpx.h62d9lqI3/q/5i', 'admin'); -- password is 'admin123'

INSERT IGNORE INTO crops (id, name, soil_type, min_temp, max_temp, min_humidity, max_humidity, rainfall_info, description) VALUES
(1, 'Rice', 'Clay', 20.0, 35.0, 80.0, 100.0, 'High', 'Requires standing water, very common in tropical areas.'),
(2, 'Wheat', 'Loamy', 10.0, 25.0, 50.0, 70.0, 'Moderate', 'Major cereal crop, best grown in moderate temps.'),
(3, 'Maize', 'Sandy', 18.0, 27.0, 50.0, 80.0, 'Moderate', 'Corn used for various purposes.'),
(4, 'Cotton', 'Black', 21.0, 30.0, 50.0, 75.0, 'Moderate', 'Black soil is best suited for cotton.'),
(5, 'Sugarcane', 'Loamy', 20.0, 35.0, 60.0, 85.0, 'High', 'Takes almost a year to harvest.');

INSERT IGNORE INTO diseases (id, name, symptoms, treatment) VALUES
(1, 'Blight', 'Yellowing and wilting of leaves, brown spots.', 'Use copper-based fungicides. Remove infected plants.'),
(2, 'Rust', 'Rust-colored spots on stems and leaves.', 'Apply neem oil, ensure proper spacing for air circulation.'),
(3, 'Mildew', 'White powdery patches on leaves.', 'Spray with sulfur-based fungicide or baking soda solution. Avoid overhead watering.');
