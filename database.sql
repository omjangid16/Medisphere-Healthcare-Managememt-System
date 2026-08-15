-- MediSphere Database Initialisation Script
-- Import this script in phpMyAdmin

CREATE DATABASE IF NOT EXISTS `medisphere`;
USE `medisphere`;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(30) NOT NULL,
  `dob` DATE NOT NULL,
  `gender` VARCHAR(20) NOT NULL,
  `bloodGroup` VARCHAR(10) NOT NULL,
  `allergies` TEXT,
  `existingConditions` TEXT,
  `emergencyContact` VARCHAR(255) NOT NULL,
  `healthScore` INT DEFAULT 84,
  `streak` INT DEFAULT 5,
  `avatar` LONGTEXT,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed default user (password: Password123!)
INSERT INTO `users` (`name`, `email`, `password`, `phone`, `dob`, `gender`, `bloodGroup`, `allergies`, `existingConditions`, `emergencyContact`, `healthScore`, `streak`)
VALUES (
  'Om Jangid',
  'user@medisphere.com',
  '$2y$10$PyqLhA8mX/CTycVyeAhvruSKpywDdINLlQSlkKjgHkOUxsHmLTvzS', -- Hashed version of 'Password123!'
  '+1 (555) 382-9102',
  '1994-06-18',
  'Male',
  'O+',
  'Peanuts, Penicillin',
  'Mild Seasonal Asthma',
  'Sarah Carter (+1 555-382-9103)',
  84,
  5
) ON DUPLICATE KEY UPDATE `email`=`email`;

-- 2. Appointments Table
CREATE TABLE IF NOT EXISTS `appointments` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_email` VARCHAR(100) NOT NULL,
  `docName` VARCHAR(100) NOT NULL,
  `specialty` VARCHAR(100) NOT NULL,
  `time` VARCHAR(20) NOT NULL,
  `date` VARCHAR(20) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_email`) REFERENCES `users`(`email`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed initial appointments for the default user
INSERT INTO `appointments` (`user_email`, `docName`, `specialty`, `time`, `date`)
VALUES 
  ('user@medisphere.com', 'Dr. Sarah Patel', 'Cardiologist', '3:00 PM', 'Today'),
  ('user@medisphere.com', 'Dr. James Wilson', 'General Physician', '10:30 AM', 'Jul 18');

-- 3. Medications Table
CREATE TABLE IF NOT EXISTS `medications` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_email` VARCHAR(100) NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `time` VARCHAR(20) NOT NULL,
  `taken` TINYINT(1) DEFAULT 0,
  `date_logged` DATE NOT NULL,
  FOREIGN KEY (`user_email`) REFERENCES `users`(`email`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed initial medications for default user
INSERT INTO `medications` (`user_email`, `name`, `time`, `taken`, `date_logged`)
VALUES
  ('user@medisphere.com', 'Amoxicillin 500mg', '12:00 PM', 0, CURDATE()),
  ('user@medisphere.com', 'Lisinopril 10mg', '08:00 PM', 0, CURDATE()),
  ('user@medisphere.com', 'Vitamin D3 1000IU', '09:00 AM', 1, CURDATE());
