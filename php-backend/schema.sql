-- MySQL Database Schema for Digital Universe - Tech Ecosystem
-- Import this SQL in PHPMyAdmin or run via MySQL command line to auto-create and seed tables.

CREATE DATABASE IF NOT EXISTS `digital_universe` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `digital_universe`;

-- -------------------------------------------------------------
-- 1. Table structure for table `categories`
-- -------------------------------------------------------------
DROP TABLE IF EXISTS `categories`;
CREATE TABLE `categories` (
  `id` VARCHAR(100) NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `image` TEXT NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed categories
INSERT INTO `categories` (`id`, `name`, `image`) VALUES
('smart-watches', 'Smart Watches', 'https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&q=80&w=400'),
('earbuds', 'Wireless Earbuds', 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=400'),
('headphones', 'Headphones', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400'),
('accessories', 'Accessories', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400');

-- -------------------------------------------------------------
-- 2. Table structure for table `products`
-- -------------------------------------------------------------
DROP TABLE IF EXISTS `products`;
CREATE TABLE `products` (
  `id` VARCHAR(100) NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `description` TEXT NOT NULL,
  `price` DOUBLE NOT NULL,
  `original_price` DOUBLE DEFAULT NULL,
  `image` TEXT NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `is_flash_sale` TINYINT(1) DEFAULT 0,
  `specs` JSON DEFAULT NULL,
  `rating` DOUBLE DEFAULT 0,
  `reviews` INT DEFAULT 0,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`category`) REFERENCES `categories` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed products
INSERT INTO `products` (`id`, `name`, `description`, `price`, `original_price`, `image`, `category`, `is_flash_sale`, `specs`, `rating`, `reviews`) VALUES
('1', 'GS Wear Fenix 8 Smart Watch', 'The GS Wear Fenix 8 represents the pinnacle of wearable technology. Engineered with a premium titanium chassis and a high-definition sapphire crystal AMOLED display, it is designed to withstand the harshest environments while providing real-time biometric analysis and precision navigation.', 12500, 15000, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800', 'smart-watches', 1, '{"Display": "1.43\\" AMOLED 466x466", "Processor": "Dual-Core Neural Engine", "Battery": "14 Days Regular / 30 Days Eco", "Sensors": "BioTracker™ 4.0 PPG", "Construction": "Military Grade Titanium", "Storage": "32GB Internal Matrix"}', 4.8, 124),
('2', 'Anker SoundCore Liberty 4 NC', 'Immerse yourself in pure acoustic precision. The Liberty 4 NC features adaptive active noise cancellation that isolates your auditory field by up to 98.5%. With custom-tuned 11mm dynamic drivers, every frequency is rendered with clinical clarity.', 18900, 22000, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800', 'earbuds', 0, '{"ANC": "Adaptive ANC 2.0 (98.5%)", "Audio": "Hi-Res LDAC Wireless", "Battery": "10H Buds / 50H with Case", "Charging": "Qi Wireless & Fast USB-C", "Standard": "IPX4 Water Resistance", "Interface": "Custom touch mapping"}', 4.9, 89),
('3', 'Amazfit Pop 3S Smart Watch', 'A masterpiece of curved zinc alloy, the Amazfit Pop 3S features a massive 1.96" display that wraps your wrist in vibrant data. Integrated AI calling and advanced blood-oxygen monitoring make it an essential tool for the modern operative.', 8999, 11000, 'https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&q=80&w=800', 'smart-watches', 0, '{"Display": "1.96\\" AMOLED HD", "Connectivity": "BT 5.2 Calling Hub", "Health": "24H SpO2 & Heart Rate", "Modes": "100+ Sports Simulation", "Build": "Curved Zinc Alloy Frame", "Water": "IP68 Certified"}', 4.5, 56),
('4', 'Redmi Buds 6 Pro', 'Engineered for the sonic purist, these buds deliver high-fidelity spatial audio through a dual-driver system. The 49dB deep noise cancellation ensures that your personal soundstage remains undisturbed by external interference.', 9500, 12500, 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=800', 'earbuds', 1, '{"Drivers": "Dual Dynamic (11mm + 6mm)", "Cancellation": "49dB Active Isolation", "Latency": "54ms Ultra-Low Response", "Audio": "Spatial 360 Audio Engine", "Battery": "9H Buds / 38H Case Total", "Voice": "Triple Mic AI Call Tech"}', 4.7, 42),
('5', 'Luxury Metal Chain Strap', 'Refined industrial aesthetics for your wrist. Crafted from high-grade 316L stainless steel, this strap features a precision-engineered magnetic clasp system that ensures a secure and comfortable fit during any mission.', 1500, 2000, 'https://images.unsplash.com/photo-1617672264414-ac6787860475?auto=format&fit=crop&q=80&w=800', 'accessories', 0, '{"Material": "316L Stainless Steel", "Clasp": "High-Strength Magnet", "Width": "22mm Standard Link", "Polish": "Anti-Corrosion Matte", "Fit": "Adjustable Link System", "Compatibility": "All Generic 22mm Swivel"}', 4.6, 18),
('6', 'Yolo Grace Ai Smart Watch', 'Where artificial intelligence meets executive style. The Yolo Grace Ai is not just a watch; it is a wearable assistant that synchronizes with your digital life. Featuring a stunning gold-finish bezel and advanced health-tracking sensors.', 7500, 9000, 'https://images.unsplash.com/photo-1508685096489-7as699b1b39c?auto=format&fit=crop&q=80&w=800', 'smart-watches', 0, '{"Assistant": "Voice-Activated AI Link", "Finish": "Electroplated Rose Gold", "Health": "Female Health Tracking+", "Sleep": "Advanced REM Analysis", "Games": "Integrated Mini-Logic", "Alerts": "Smart Notification Node"}', 4.4, 31);

-- -------------------------------------------------------------
-- 3. Table structure for table `reviews`
-- -------------------------------------------------------------
DROP TABLE IF EXISTS `reviews`;
CREATE TABLE `reviews` (
  `id` VARCHAR(100) NOT NULL,
  `product_id` VARCHAR(100) NOT NULL,
  `user_id` VARCHAR(100) NOT NULL,
  `user_name` VARCHAR(255) NOT NULL,
  `rating` INT NOT NULL,
  `comment` TEXT NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed reviews
INSERT INTO `reviews` (`id`, `product_id`, `user_id`, `user_name`, `rating`, `comment`, `created_at`) VALUES
('rev-1', '1', 'guest-1', 'Zain Ali', 5, 'Highly durable smart watch! The titanium finish is ultra premium.', CURRENT_TIMESTAMP),
('rev-2', '2', 'guest-2', 'Aisha Khan', 4, 'Excellent ANC quality for the price. Fast charging works like a charm.', CURRENT_TIMESTAMP);

-- -------------------------------------------------------------
-- 4. Table structure for table `orders`
-- -------------------------------------------------------------
DROP TABLE IF EXISTS `orders`;
CREATE TABLE `orders` (
  `id` VARCHAR(100) NOT NULL,
  `user_id` VARCHAR(100) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `total` DOUBLE NOT NULL,
  `status` VARCHAR(50) NOT NULL DEFAULT 'Pending',
  `items` JSON NOT NULL,
  `shipping_address` JSON NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------
-- 5. Table structure for table `activity_logs`
-- -------------------------------------------------------------
DROP TABLE IF EXISTS `activity_logs`;
CREATE TABLE `activity_logs` (
  `id` INT AUTO_INCREMENT,
  `action` VARCHAR(255) NOT NULL,
  `details` TEXT,
  `user_id` VARCHAR(100) DEFAULT NULL,
  `user_name` VARCHAR(255) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed initial admin logins logs
INSERT INTO `activity_logs` (`action`, `details`, `user_id`, `user_name`) VALUES
('SYSTEM_INITIALIZATION', 'Database moved successfully from Firebase to native MySQL local server stack.', 'system', 'Admin Console');
