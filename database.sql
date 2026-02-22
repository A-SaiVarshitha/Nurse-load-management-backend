CREATE DATABASE IF NOT EXISTS nurse_load_management;
USE nurse_load_management;

DROP TABLE IF EXISTS assignments;
DROP TABLE IF EXISTS workload_metrics;
DROP TABLE IF EXISTS shifts;
DROP TABLE IF EXISTS patients;
DROP TABLE IF EXISTS nurses;

CREATE TABLE nurses (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  specialization VARCHAR(50),
  max_hours_per_week INT DEFAULT 40,
  current_hours_this_week DECIMAL(5,2) DEFAULT 0,
  burnout_score DECIMAL(3,2) DEFAULT 0,
  status ENUM('available', 'on_shift', 'off_duty') DEFAULT 'available',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE patients (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  acuity_level ENUM('low', 'medium', 'high', 'critical') NOT NULL,
  care_hours_required DECIMAL(4,2) NOT NULL,
  admission_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status ENUM('admitted', 'discharged') DEFAULT 'admitted'
);

CREATE TABLE shifts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nurse_id INT NOT NULL,
  shift_date DATE NOT NULL,
  shift_type ENUM('morning', 'evening', 'night') NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  hours DECIMAL(4,2) NOT NULL,
  status ENUM('scheduled', 'completed', 'cancelled') DEFAULT 'scheduled',
  FOREIGN KEY (nurse_id) REFERENCES nurses(id) ON DELETE CASCADE
);

CREATE TABLE assignments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nurse_id INT NOT NULL,
  patient_id INT NOT NULL,
  shift_id INT NOT NULL,
  assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (nurse_id) REFERENCES nurses(id) ON DELETE CASCADE,
  FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
  FOREIGN KEY (shift_id) REFERENCES shifts(id) ON DELETE CASCADE
);

CREATE TABLE workload_metrics (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nurse_id INT NOT NULL,
  date DATE NOT NULL,
  patient_count INT DEFAULT 0,
  total_acuity_score DECIMAL(5,2) DEFAULT 0,
  workload_percentage DECIMAL(5,2) DEFAULT 0,
  FOREIGN KEY (nurse_id) REFERENCES nurses(id) ON DELETE CASCADE
);

-- Sample data
INSERT INTO nurses (name, email, specialization, max_hours_per_week) VALUES
('Sarah Johnson', 'sarah.j@hospital.com', 'ICU', 40),
('Michael Chen', 'michael.c@hospital.com', 'General', 40),
('Emily Davis', 'emily.d@hospital.com', 'Pediatrics', 36),
('Robert Wilson', 'robert.w@hospital.com', 'ICU', 40);

INSERT INTO patients (name, acuity_level, care_hours_required) VALUES
('Patient A', 'critical', 8.0),
('Patient B', 'high', 6.0),
('Patient C', 'medium', 4.0),
('Patient D', 'low', 2.0),
('Patient E', 'medium', 4.0);

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(100) NOT NULL,
  role ENUM('admin', 'hospital') NOT NULL,
  hospital_name VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
