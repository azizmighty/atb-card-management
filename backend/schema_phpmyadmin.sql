-- =============================================================================
-- ATB Tunisia - Internal Credit Card Management System Database Schema
-- Database DDL (MySQL 8.0+)
-- Target: Arab Tunisian Bank (ATB) - Agence / Cabinet / Tiroir / Matrice
-- =============================================================================
-- This file is optimized for phpMyAdmin import
-- Instructions:
-- 1. Create a database named "atb_card_management" in phpMyAdmin
-- 2. Select the database
-- 3. Click "Import" tab
-- 4. Choose this file and click "Go"
-- =============================================================================

-- -----------------------------------------------------------------------------
-- Table: roles
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `roles` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `code` VARCHAR(50) NOT NULL UNIQUE,
  `name` VARCHAR(100) NOT NULL,
  `description` VARCHAR(255) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed Roles
INSERT INTO `roles` (`code`, `name`, `description`) VALUES
('ADMIN', 'Administrateur', 'Accès complet au système, gestion des utilisateurs, agences, armoires et audit'),
('AGENT', 'Agent Guichet', 'Recherche de cartes, consultation, modification de statut, déplacement de carte');

-- -----------------------------------------------------------------------------
-- Table: agencies
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `agencies` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `code` VARCHAR(20) NOT NULL UNIQUE,
  `name` VARCHAR(150) NOT NULL,
  `address` VARCHAR(255) NOT NULL,
  `city` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(50) NOT NULL,
  `manager` VARCHAR(150) NOT NULL,
  `latitude` DECIMAL(10,8) DEFAULT NULL,
  `longitude` DECIMAL(11,8) DEFAULT NULL,
  `status` ENUM('Active', 'Inactive') DEFAULT 'Active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- Table: users
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(50) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `first_name` VARCHAR(100) NOT NULL,
  `last_name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150) NOT NULL UNIQUE,
  `role_id` INT UNSIGNED NOT NULL,
  `agency_id` INT UNSIGNED NOT NULL,
  `status` ENUM('Active', 'Inactive', 'Suspended') DEFAULT 'Active',
  `avatar` VARCHAR(255) DEFAULT NULL,
  `last_login` TIMESTAMP NULL DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE RESTRICT,
  FOREIGN KEY (`agency_id`) REFERENCES `agencies` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- Table: cabinets
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `cabinets` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `agency_id` INT UNSIGNED NOT NULL,
  `code` VARCHAR(20) NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `total_drawers` INT UNSIGNED NOT NULL DEFAULT 5,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`agency_id`) REFERENCES `agencies` (`id`) ON DELETE CASCADE,
  UNIQUE KEY `unique_cabinet_per_agency` (`agency_id`, `code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- Table: drawers
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `drawers` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `cabinet_id` INT UNSIGNED NOT NULL,
  `drawer_number` INT UNSIGNED NOT NULL,
  `rows_count` INT UNSIGNED NOT NULL DEFAULT 5, -- A, B, C, D, E
  `cols_count` INT UNSIGNED NOT NULL DEFAULT 10, -- 1 to 10
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`cabinet_id`) REFERENCES `cabinets` (`id`) ON DELETE CASCADE,
  UNIQUE KEY `unique_drawer_per_cabinet` (`cabinet_id`, `drawer_number`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- Table: clients
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `clients` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `cin` VARCHAR(20) NOT NULL UNIQUE,
  `first_name` VARCHAR(100) NOT NULL,
  `last_name` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(30) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `address` VARCHAR(255) NOT NULL,
  `photo_url` VARCHAR(255) DEFAULT NULL,
  `agency_id` INT UNSIGNED NOT NULL,
  `status` ENUM('Actif', 'Inactif', 'En Attente') DEFAULT 'Actif',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`agency_id`) REFERENCES `agencies` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- Table: accounts
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `accounts` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `client_id` INT UNSIGNED NOT NULL,
  `account_number` VARCHAR(34) NOT NULL UNIQUE, -- RIB / Account No
  `currency` VARCHAR(10) NOT NULL DEFAULT 'TND',
  `opening_date` DATE NOT NULL,
  `status` ENUM('Actif', 'Bloqué', 'Fermé') DEFAULT 'Actif',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- Table: cards
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `cards` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `client_id` INT UNSIGNED NOT NULL,
  `account_id` INT UNSIGNED NOT NULL,
  `card_number_masked` VARCHAR(20) NOT NULL, -- e.g., **** **** **** 1234
  `card_number_hash` VARCHAR(255) NOT NULL,
  `brand` ENUM('VISA', 'MASTERCARD', 'AMEX') NOT NULL,
  `type` VARCHAR(100) NOT NULL,
  `category` ENUM('Debit', 'Credit') NOT NULL DEFAULT 'Debit',
  `issue_date` DATE NOT NULL,
  `expiry_date` DATE NOT NULL,
  `status` ENUM('En stock', 'À remettre', 'Remise', 'Bloquée', 'Expirée') DEFAULT 'En stock',
  `agency_id` INT UNSIGNED NOT NULL,
  `cabinet_id` INT UNSIGNED NOT NULL,
  `drawer_id` INT UNSIGNED NOT NULL,
  `row_letter` CHAR(1) NOT NULL, -- 'A', 'B', 'C', 'D', 'E'
  `col_number` INT UNSIGNED NOT NULL, -- 1 to 10
  `assigned_agent_id` INT UNSIGNED DEFAULT NULL,
  `received_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `delivered_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`) ON DELETE CASCADE,
  FOREIGN KEY (`account_id`) REFERENCES `accounts` (`id`) ON DELETE CASCADE,
  FOREIGN KEY (`agency_id`) REFERENCES `agencies` (`id`) ON DELETE RESTRICT,
  FOREIGN KEY (`cabinet_id`) REFERENCES `cabinets` (`id`) ON DELETE RESTRICT,
  FOREIGN KEY (`drawer_id`) REFERENCES `drawers` (`id`) ON DELETE RESTRICT,
  FOREIGN KEY (`assigned_agent_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  UNIQUE KEY `unique_matrix_position` (`agency_id`, `cabinet_id`, `drawer_id`, `row_letter`, `col_number`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- Table: movements
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `movements` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `card_id` INT UNSIGNED NOT NULL,
  `from_agency_id` INT UNSIGNED NOT NULL,
  `to_agency_id` INT UNSIGNED NOT NULL,
  `from_cabinet_id` INT UNSIGNED NOT NULL,
  `to_cabinet_id` INT UNSIGNED NOT NULL,
  `from_drawer_id` INT UNSIGNED NOT NULL,
  `to_drawer_id` INT UNSIGNED NOT NULL,
  `from_row` CHAR(1) NOT NULL,
  `to_row` CHAR(1) NOT NULL,
  `from_col` INT UNSIGNED NOT NULL,
  `to_col` INT UNSIGNED NOT NULL,
  `moved_by_user_id` INT UNSIGNED NOT NULL,
  `reason` VARCHAR(255) DEFAULT 'Réorganisation interne',
  `moved_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`card_id`) REFERENCES `cards` (`id`) ON DELETE CASCADE,
  FOREIGN KEY (`moved_by_user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- Table: audit_logs
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `audit_logs` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT UNSIGNED DEFAULT NULL,
  `user_name` VARCHAR(150) NOT NULL,
  `role` VARCHAR(50) NOT NULL,
  `action` VARCHAR(50) NOT NULL, -- LOGIN, LOGOUT, SEARCH, MOVE, CREATE, UPDATE, DELETE
  `module` VARCHAR(100) NOT NULL,
  `details` TEXT NOT NULL,
  `ip_address` VARCHAR(45) NOT NULL,
  `agency_id` INT UNSIGNED DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- Table: notifications
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `notifications` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(150) NOT NULL,
  `message` TEXT NOT NULL,
  `type` ENUM('info', 'success', 'warning', 'error') DEFAULT 'info',
  `user_id` INT UNSIGNED DEFAULT NULL,
  `is_read` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- Table: personal_access_tokens (Laravel Sanctum, required by /api/login)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `personal_access_tokens` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `tokenable_type` VARCHAR(255) NOT NULL,
  `tokenable_id` BIGINT UNSIGNED NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `token` VARCHAR(64) NOT NULL UNIQUE,
  `abilities` TEXT DEFAULT NULL,
  `last_used_at` TIMESTAMP NULL DEFAULT NULL,
  `expires_at` TIMESTAMP NULL DEFAULT NULL,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  KEY `personal_access_tokens_tokenable` (`tokenable_type`, `tokenable_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
