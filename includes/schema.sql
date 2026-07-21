-- Database Schema for Next-Gen Universal CMS

CREATE TABLE IF NOT EXISTS `users` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `username` VARCHAR(50) NOT NULL UNIQUE,
    `password` VARCHAR(255) NOT NULL,
    `email` VARCHAR(100),
    `role` ENUM('superadmin', 'admin', 'editor', 'viewer') DEFAULT 'admin',
    `2fa_secret` VARCHAR(255) NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS `activity_logs` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `user_id` INT NOT NULL,
    `action` VARCHAR(255) NOT NULL,
    `details` TEXT,
    `ip_address` VARCHAR(50),
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `notifications` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `title` VARCHAR(255) NOT NULL,
    `message` TEXT,
    `type` VARCHAR(50) DEFAULT 'info',
    `is_read` BOOLEAN DEFAULT 0,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS `categories` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(100) NOT NULL,
    `slug` VARCHAR(100) NOT NULL UNIQUE,
    `type` ENUM('project', 'video', 'tutorial', 'gallery', 'post') DEFAULT 'post'
);

CREATE TABLE IF NOT EXISTS `settings` (
    `setting_key` VARCHAR(50) PRIMARY KEY,
    `setting_value` TEXT
);

CREATE TABLE IF NOT EXISTS `media_library` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `file_name` VARCHAR(255) NOT NULL,
    `original_name` VARCHAR(255) NOT NULL,
    `file_path` VARCHAR(255) NOT NULL,
    `file_type` VARCHAR(100), -- image/jpeg, video/mp4, application/pdf, etc.
    `file_size` INT,
    `dimensions` VARCHAR(50),
    `alt_text` VARCHAR(255),
    `uploaded_by` INT,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`uploaded_by`) REFERENCES `users`(`id`) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS `projects` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `title` VARCHAR(255) NOT NULL,
    `category_id` INT NULL,
    `short_description` TEXT,
    `full_description` LONGTEXT,
    `status` ENUM('published', 'draft', 'hidden') DEFAULT 'published',
    `seo_title` VARCHAR(255),
    `seo_description` TEXT,
    `tags` VARCHAR(255),
    `featured` BOOLEAN DEFAULT 0,
    `thumbnail_id` INT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON DELETE SET NULL,
    FOREIGN KEY (`thumbnail_id`) REFERENCES `media_library`(`id`) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS `gallery` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `title` VARCHAR(255) NOT NULL,
    `description` TEXT,
    `featured` BOOLEAN DEFAULT 0,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS `gallery_items` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `gallery_id` INT NOT NULL,
    `media_id` INT NOT NULL,
    `sort_order` INT DEFAULT 0,
    FOREIGN KEY (`gallery_id`) REFERENCES `gallery`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`media_id`) REFERENCES `media_library`(`id`) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `videos` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `title` VARCHAR(255) NOT NULL,
    `category_id` INT NULL,
    `description` TEXT,
    `media_id` INT NULL, -- if uploaded locally
    `video_url` VARCHAR(255), -- if external (YouTube)
    `thumbnail_id` INT NULL,
    `featured` BOOLEAN DEFAULT 0,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON DELETE SET NULL,
    FOREIGN KEY (`media_id`) REFERENCES `media_library`(`id`) ON DELETE SET NULL,
    FOREIGN KEY (`thumbnail_id`) REFERENCES `media_library`(`id`) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS `tutorials` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `title` VARCHAR(255) NOT NULL,
    `category_id` INT NULL,
    `content` LONGTEXT,
    `video_id` INT NULL,
    `pdf_media_id` INT NULL,
    `thumbnail_id` INT NULL,
    `status` ENUM('published', 'draft') DEFAULT 'published',
    `downloads` INT DEFAULT 0,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON DELETE SET NULL,
    FOREIGN KEY (`video_id`) REFERENCES `videos`(`id`) ON DELETE SET NULL,
    FOREIGN KEY (`pdf_media_id`) REFERENCES `media_library`(`id`) ON DELETE SET NULL,
    FOREIGN KEY (`thumbnail_id`) REFERENCES `media_library`(`id`) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS `homepage_sections` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `section_key` VARCHAR(100) UNIQUE NOT NULL,
    `title` VARCHAR(255),
    `subtitle` TEXT,
    `content` LONGTEXT,
    `media_id` INT NULL,
    `button_text` VARCHAR(100),
    `button_link` VARCHAR(255),
    FOREIGN KEY (`media_id`) REFERENCES `media_library`(`id`) ON DELETE SET NULL
);
