-- Database Schema for Danki CMS

CREATE DATABASE IF NOT EXISTS danki_cms;
USE danki_cms;

-- Users Table (Strictly 2 Admins)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('super_admin', 'admin') NOT NULL,
    status ENUM('active', 'locked') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert Default Admins (Passwords must be hashed via bcrypt in production)
-- Assuming password is 'password123'
INSERT IGNORE INTO users (name, email, password, role) VALUES 
('Super Administrator', 'superadmin@danki.com', '$2b$10$EP/Yg.Zf/4F3oYjQoI2Mce8Fp.d3y4MvE1C5l2Qy4Bqg6z2R8oOZy', 'super_admin'),
('Site Administrator', 'admin@danki.com', '$2b$10$EP/Yg.Zf/4F3oYjQoI2Mce8Fp.d3y4MvE1C5l2Qy4Bqg6z2R8oOZy', 'admin');

-- Activity Logs
CREATE TABLE IF NOT EXISTS activity_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    action VARCHAR(255) NOT NULL,
    details TEXT,
    ip_address VARCHAR(45),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- System Settings
CREATE TABLE IF NOT EXISTS settings (
    setting_key VARCHAR(100) PRIMARY KEY,
    setting_value TEXT NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT IGNORE INTO settings (setting_key, setting_value) VALUES 
('site_name', 'Danki Pro'),
('maintenance_mode', 'false'),
('theme_color', '#6366f1');
