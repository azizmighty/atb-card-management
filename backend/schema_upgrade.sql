-- =============================================================================
-- ATB Tunisia - Upgrade an EXISTING atb_card_management database
-- =============================================================================
-- Use this when the database already contains data you want to keep.
-- (schema.sql drops every table, this script only adds what is missing.)
--
-- phpMyAdmin: select the "atb_card_management" database -> Import -> this file.
--
-- It adds the columns and tables the Laravel models write to but that the
-- first version of schema.sql never created (updated_at, photo_url, status,
-- card_number_hash, movement positions, Sanctum tokens, ...). Without them
-- every INSERT coming from the website fails and nothing is stored.
-- =============================================================================

USE `atb_card_management`;

DROP PROCEDURE IF EXISTS `atb_add_column`;
DELIMITER //
CREATE PROCEDURE `atb_add_column`(IN tbl VARCHAR(64), IN col VARCHAR(64), IN definition TEXT)
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.TABLES
             WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = tbl)
     AND NOT EXISTS (SELECT 1 FROM information_schema.COLUMNS
                     WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = tbl AND COLUMN_NAME = col) THEN
    SET @ddl = CONCAT('ALTER TABLE `', tbl, '` ADD COLUMN `', col, '` ', definition);
    PREPARE stmt FROM @ddl;
    EXECUTE stmt;
    DEALLOCATE PREPARE stmt;
  END IF;
END //
DELIMITER ;

-- users -------------------------------------------------------------------
CALL atb_add_column('users', 'last_login', 'TIMESTAMP NULL DEFAULT NULL');
CALL atb_add_column('users', 'remember_token', 'VARCHAR(100) DEFAULT NULL');
CALL atb_add_column('users', 'updated_at', 'TIMESTAMP NULL DEFAULT NULL');
ALTER TABLE `users` MODIFY `status` ENUM('Active', 'Inactive', 'Suspended') DEFAULT 'Active';

-- clients -----------------------------------------------------------------
CALL atb_add_column('clients', 'photo_url', 'VARCHAR(255) DEFAULT NULL');
CALL atb_add_column('clients', 'status', "ENUM('Actif', 'Inactif', 'En Attente') DEFAULT 'Actif'");
CALL atb_add_column('clients', 'updated_at', 'TIMESTAMP NULL DEFAULT NULL');

-- cards -------------------------------------------------------------------
CALL atb_add_column('cards', 'card_number_hash', "VARCHAR(255) NOT NULL DEFAULT ''");
CALL atb_add_column('cards', 'received_at', 'TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP');
CALL atb_add_column('cards', 'delivered_at', 'TIMESTAMP NULL DEFAULT NULL');
CALL atb_add_column('cards', 'updated_at', 'TIMESTAMP NULL DEFAULT NULL');
ALTER TABLE `cards` MODIFY `brand` ENUM('VISA', 'MASTERCARD', 'AMEX') NOT NULL;
ALTER TABLE `cards` MODIFY `type` VARCHAR(100) NOT NULL;
ALTER TABLE `cards` MODIFY `issue_date` DATE NOT NULL;
ALTER TABLE `cards` MODIFY `expiry_date` DATE NOT NULL;

-- movements ---------------------------------------------------------------
CALL atb_add_column('movements', 'from_agency_id', 'INT UNSIGNED NOT NULL DEFAULT 1');
CALL atb_add_column('movements', 'to_agency_id', 'INT UNSIGNED NOT NULL DEFAULT 1');
CALL atb_add_column('movements', 'from_cabinet_id', 'INT UNSIGNED NOT NULL DEFAULT 1');
CALL atb_add_column('movements', 'to_cabinet_id', 'INT UNSIGNED NOT NULL DEFAULT 1');
CALL atb_add_column('movements', 'from_drawer_id', 'INT UNSIGNED NOT NULL DEFAULT 1');
CALL atb_add_column('movements', 'to_drawer_id', 'INT UNSIGNED NOT NULL DEFAULT 1');
CALL atb_add_column('movements', 'from_row', "CHAR(1) NOT NULL DEFAULT 'A'");
CALL atb_add_column('movements', 'to_row', "CHAR(1) NOT NULL DEFAULT 'A'");
CALL atb_add_column('movements', 'from_col', 'INT UNSIGNED NOT NULL DEFAULT 1');
CALL atb_add_column('movements', 'to_col', 'INT UNSIGNED NOT NULL DEFAULT 1');

-- audit_logs --------------------------------------------------------------
CALL atb_add_column('audit_logs', 'user_id', 'INT UNSIGNED DEFAULT NULL');
CALL atb_add_column('audit_logs', 'agency_id', 'INT UNSIGNED DEFAULT NULL');

DROP PROCEDURE `atb_add_column`;

-- notifications -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS `notifications` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(150) NOT NULL,
  `message` TEXT NOT NULL,
  `type` ENUM('info', 'success', 'warning', 'error') DEFAULT 'info',
  `user_id` INT UNSIGNED DEFAULT NULL,
  `is_read` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- personal_access_tokens (Laravel Sanctum, required by /api/login) ---------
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
