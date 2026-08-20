-- =============================================================================
-- ATB Tunisia - Internal Credit Card Management System Database Schema
-- Target Database: atb_card_management
-- MySQL 8.0 / MariaDB Compatible
-- PRODUCTION CLEAN DATABASE - NO DUMMY CARDS/CLIENTS
-- =============================================================================

CREATE DATABASE IF NOT EXISTS `atb_card_management` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `atb_card_management`;

-- Disable Foreign Key checks for clean setup
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `personal_access_tokens`;
DROP TABLE IF EXISTS `notifications`;
DROP TABLE IF EXISTS `audit_logs`;
DROP TABLE IF EXISTS `movements`;
DROP TABLE IF EXISTS `cards`;
DROP TABLE IF EXISTS `accounts`;
DROP TABLE IF EXISTS `clients`;
DROP TABLE IF EXISTS `drawers`;
DROP TABLE IF EXISTS `cabinets`;
DROP TABLE IF EXISTS `users`;
DROP TABLE IF EXISTS `agencies`;
DROP TABLE IF EXISTS `roles`;
SET FOREIGN_KEY_CHECKS = 1;

-- -----------------------------------------------------------------------------
-- 1. Table: roles
-- -----------------------------------------------------------------------------
CREATE TABLE `roles` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `code` VARCHAR(50) NOT NULL UNIQUE,
  `name` VARCHAR(100) NOT NULL,
  `description` VARCHAR(255) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `roles` (`id`, `code`, `name`, `description`) VALUES
(1, 'ADMIN', 'Administrateur', 'Accès complet au système et gestion des habilitations'),
(2, 'AGENT', 'Agent Guichet', 'Recherche, consultation, attribution et déplacement de cartes');

-- -----------------------------------------------------------------------------
-- 2. Table: agencies
-- -----------------------------------------------------------------------------
CREATE TABLE `agencies` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `code` VARCHAR(20) NOT NULL UNIQUE,
  `name` VARCHAR(150) NOT NULL,
  `address` VARCHAR(255) NOT NULL,
  `city` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(50) NOT NULL,
  `manager` VARCHAR(150) NOT NULL,
  `latitude` DECIMAL(10,8) DEFAULT NULL,
  `longitude` DECIMAL(11,8) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `agencies` (`id`, `code`, `name`, `address`, `city`, `phone`, `manager`, `latitude`, `longitude`) VALUES
(1, 'TUN-01', 'Tunis Centre', '1, Avenue Habib Bourguiba', 'Tunis', '+216 71 340 000', 'Mohamed Salah Mansour', 36.80020000, 10.18600000),
(2, 'ARI-02', 'Ariana Ville', 'Route de La Soukra', 'Ariana', '+216 71 700 111', 'Fatma Karray', 36.86650000, 10.19300000),
(3, 'SOU-03', 'Sousse Corniche', 'Boulevard 14 Janvier', 'Sousse', '+216 73 225 444', 'Karim Bouzid', 35.82560000, 10.64110000),
(4, 'MON-04', 'Monastir Centre', 'Avenue Habib Bourguiba', 'Monastir', '+216 73 461 888', 'Olfa Ben Ammar', 35.77700000, 10.82610000),
(5, 'SFA-05', 'Sfax Hédi Chaker', 'Avenue Habib Maazoun', 'Sfax', '+216 74 298 500', 'Bilel Ben Salem', 34.74060000, 10.76030000);

-- -----------------------------------------------------------------------------
-- 3. Table: users (Bank Employees)
-- -----------------------------------------------------------------------------
CREATE TABLE `users` (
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
  `remember_token` VARCHAR(100) DEFAULT NULL,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`),
  FOREIGN KEY (`agency_id`) REFERENCES `agencies` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- User accounts with strict passwords:
-- m.ali -> AgentPassword123!
-- admin -> AdminPassword123!
INSERT INTO `users` (`id`, `username`, `password_hash`, `first_name`, `last_name`, `email`, `role_id`, `agency_id`, `status`, `avatar`) VALUES
(1, 'm.ali', '$2y$10$wT0l0.72Vv5.E8wP9Yn.J.jS1V7E0e.j0k.j5g.Xm.y1K0z.e2n59', 'Mohamed', 'Ali', 'm.ali@atb.tn', 2, 1, 'Active', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'),
(2, 'admin', '$2y$10$X8j0.72Vv5.E8wP9Yn.J.jS1V7E0e.j0k.j5g.Xm.y1K0z.e2n59', 'Admin', 'Principal', 'admin@atb.tn', 1, 1, 'Active', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250');

-- -----------------------------------------------------------------------------
-- 4. Table: cabinets
-- -----------------------------------------------------------------------------
CREATE TABLE `cabinets` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `agency_id` INT UNSIGNED NOT NULL,
  `code` VARCHAR(20) NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `total_drawers` INT UNSIGNED NOT NULL DEFAULT 5,
  FOREIGN KEY (`agency_id`) REFERENCES `agencies` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `cabinets` (`id`, `agency_id`, `code`, `name`, `total_drawers`) VALUES
(1, 1, 'A', 'Armoire A - Cartes Guichet', 5),
(2, 1, 'B', 'Armoire B - Cartes Premium', 5),
(3, 2, 'A', 'Armoire A - Cartes Principales', 5),
(4, 3, 'A', 'Armoire A - Cartes Sousse', 5),
(5, 4, 'A', 'Armoire A - Cartes Monastir', 5),
(6, 5, 'A', 'Armoire A - Cartes Sfax', 5);

-- -----------------------------------------------------------------------------
-- 5. Table: drawers
-- -----------------------------------------------------------------------------
CREATE TABLE `drawers` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `cabinet_id` INT UNSIGNED NOT NULL,
  `drawer_number` INT UNSIGNED NOT NULL,
  `rows_count` INT UNSIGNED NOT NULL DEFAULT 5,
  `cols_count` INT UNSIGNED NOT NULL DEFAULT 10,
  FOREIGN KEY (`cabinet_id`) REFERENCES `cabinets` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `drawers` (`id`, `cabinet_id`, `drawer_number`, `rows_count`, `cols_count`) VALUES
(1, 1, 1, 5, 10),
(2, 1, 2, 5, 10),
(3, 1, 3, 5, 10),
(4, 1, 4, 5, 10),
(5, 1, 5, 5, 10);

-- -----------------------------------------------------------------------------
-- 6. Table: clients (Empty clean slate for real user input)
-- -----------------------------------------------------------------------------
CREATE TABLE `clients` (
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
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  FOREIGN KEY (`agency_id`) REFERENCES `agencies` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 7. Table: accounts (Empty clean slate)
-- -----------------------------------------------------------------------------
CREATE TABLE `accounts` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `client_id` INT UNSIGNED NOT NULL,
  `account_number` VARCHAR(34) NOT NULL UNIQUE,
  `currency` VARCHAR(10) DEFAULT 'TND',
  `opening_date` DATE NOT NULL,
  `status` ENUM('Actif', 'Bloqué', 'Fermé') DEFAULT 'Actif',
  FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 8. Table: cards (Empty clean slate)
-- -----------------------------------------------------------------------------
CREATE TABLE `cards` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `client_id` INT UNSIGNED NOT NULL,
  `account_id` INT UNSIGNED NOT NULL,
  `card_number_masked` VARCHAR(20) NOT NULL,
  `card_number_hash` VARCHAR(255) NOT NULL,
  `brand` ENUM('VISA', 'MASTERCARD', 'AMEX') NOT NULL,
  `type` VARCHAR(100) NOT NULL, -- Visa Signature, Visa Electron, Visa Classique, Mastercard World, VISA GOLD, etc.
  `category` ENUM('Debit', 'Credit') NOT NULL DEFAULT 'Debit',
  `issue_date` DATE NOT NULL,
  `expiry_date` DATE NOT NULL,
  `status` ENUM('En stock', 'À remettre', 'Remise', 'Bloquée', 'Expirée') DEFAULT 'En stock',
  `agency_id` INT UNSIGNED NOT NULL,
  `cabinet_id` INT UNSIGNED NOT NULL,
  `drawer_id` INT UNSIGNED NOT NULL,
  `row_letter` CHAR(1) NOT NULL,
  `col_number` INT UNSIGNED NOT NULL,
  `assigned_agent_id` INT UNSIGNED DEFAULT NULL,
  `received_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `delivered_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`),
  FOREIGN KEY (`account_id`) REFERENCES `accounts` (`id`),
  FOREIGN KEY (`agency_id`) REFERENCES `agencies` (`id`),
  FOREIGN KEY (`cabinet_id`) REFERENCES `cabinets` (`id`),
  FOREIGN KEY (`drawer_id`) REFERENCES `drawers` (`id`),
  UNIQUE KEY `unique_matrix_cell` (`agency_id`, `cabinet_id`, `drawer_id`, `row_letter`, `col_number`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 9. Table: movements
-- -----------------------------------------------------------------------------
CREATE TABLE `movements` (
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
  `reason` VARCHAR(255) DEFAULT 'Réorganisation',
  `moved_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`card_id`) REFERENCES `cards` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 10. Table: audit_logs
-- -----------------------------------------------------------------------------
CREATE TABLE `audit_logs` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT UNSIGNED DEFAULT NULL,
  `agency_id` INT UNSIGNED DEFAULT NULL,
  `user_name` VARCHAR(150) NOT NULL,
  `role` VARCHAR(50) NOT NULL,
  `action` VARCHAR(50) NOT NULL,
  `module` VARCHAR(100) NOT NULL,
  `details` TEXT NOT NULL,
  `ip_address` VARCHAR(45) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 11. Table: notifications
-- -----------------------------------------------------------------------------
CREATE TABLE `notifications` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(150) NOT NULL,
  `message` TEXT NOT NULL,
  `type` ENUM('info', 'success', 'warning', 'error') DEFAULT 'info',
  `user_id` INT UNSIGNED DEFAULT NULL,
  `is_read` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 12. Table: personal_access_tokens (required by Laravel Sanctum for /api/login)
-- -----------------------------------------------------------------------------
CREATE TABLE `personal_access_tokens` (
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
