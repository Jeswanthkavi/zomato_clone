-- Zomato Clone Database Schema

CREATE DATABASE IF NOT EXISTS zomato_clone;
USE zomato_clone;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  phone VARCHAR(10) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Restaurants table
CREATE TABLE IF NOT EXISTS restaurants (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  cuisine_type VARCHAR(100),
  location_name VARCHAR(150),
  cost_for_two INT,
  avg_rating DECIMAL(3, 1) DEFAULT 4.0,
  is_open BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Menu items table
CREATE TABLE IF NOT EXISTS menu_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  restaurant_id INT NOT NULL,
  item_name VARCHAR(100) NOT NULL,
  description TEXT,
  category VARCHAR(50),
  price DECIMAL(8, 2) NOT NULL,
  is_veg BOOLEAN DEFAULT TRUE,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE
);

-- Addresses table
CREATE TABLE IF NOT EXISTS addresses (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  full_address TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Coupons table
CREATE TABLE IF NOT EXISTS coupons (
  id INT PRIMARY KEY AUTO_INCREMENT,
  code VARCHAR(50) UNIQUE NOT NULL,
  discount_percentage DECIMAL(5, 2),
  max_discount_amount DECIMAL(8, 2),
  min_order_value DECIMAL(8, 2),
  expiry_date DATETIME,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  restaurant_id INT NOT NULL,
  address_id INT NOT NULL,
  coupon_id INT,
  item_total DECIMAL(10, 2),
  delivery_fee DECIMAL(10, 2),
  taxes DECIMAL(10, 2),
  grand_total DECIMAL(10, 2),
  payment_mode VARCHAR(50),
  payment_status VARCHAR(50) DEFAULT 'Pending',
  order_status VARCHAR(50) DEFAULT 'Placed',
  order_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (restaurant_id) REFERENCES restaurants(id),
  FOREIGN KEY (address_id) REFERENCES addresses(id),
  FOREIGN KEY (coupon_id) REFERENCES coupons(id)
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_id INT NOT NULL,
  menu_item_id INT NOT NULL,
  quantity INT NOT NULL,
  price_per_unit DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- Sample data for testing

-- Insert sample restaurants
INSERT INTO restaurants (name, cuisine_type, location_name, cost_for_two, avg_rating, is_open) VALUES
('Pizza Palace', 'Italian', 'Downtown', 600, 4.5, TRUE),
('Burger Junction', 'American', 'Midtown', 500, 4.2, TRUE),
('Sushi Master', 'Japanese', 'North Bay', 1200, 4.7, TRUE),
('Curry House', 'Indian', 'South End', 400, 4.4, TRUE),
('Dragon Wok', 'Chinese', 'East Side', 550, 4.3, TRUE);

-- Insert sample menu items
INSERT INTO menu_items (restaurant_id, item_name, description, category, price, is_veg, is_available) VALUES
(1, 'Margherita Pizza', 'Classic cheese pizza with basil', 'Main Course', 299, TRUE, TRUE),
(1, 'Pepperoni Pizza', 'Loaded with pepperoni', 'Main Course', 349, FALSE, TRUE),
(1, 'Garlic Bread', 'Crispy garlic bread', 'Starter', 149, TRUE, TRUE),
(1, 'Coke', 'Chilled coca cola', 'Beverage', 50, TRUE, TRUE),
(2, 'Burger Deluxe', 'Double beef patty with cheese', 'Main Course', 299, FALSE, TRUE),
(2, 'Veggie Burger', 'Plant based burger', 'Main Course', 199, TRUE, TRUE),
(2, 'French Fries', 'Crispy golden fries', 'Starter', 99, TRUE, TRUE),
(3, 'Sushi Roll Set', 'Assorted fresh sushi rolls', 'Main Course', 599, FALSE, TRUE),
(3, 'Vegetable Sushi', 'Fresh vegetable sushi', 'Main Course', 349, TRUE, TRUE),
(3, 'Miso Soup', 'Traditional miso soup', 'Starter', 149, TRUE, TRUE),
(4, 'Chicken Tikka Masala', 'Tender chicken in creamy sauce', 'Main Course', 349, FALSE, TRUE),
(4, 'Paneer Tikka', 'Cottage cheese tikka', 'Starter', 199, TRUE, TRUE),
(4, 'Biryani', 'Fragrant rice with meat', 'Main Course', 299, FALSE, TRUE),
(5, 'Chow Mein', 'Stir fried noodles', 'Main Course', 199, FALSE, TRUE),
(5, 'Vegetable Hakka Noodles', 'Stir fried vegetable noodles', 'Main Course', 149, TRUE, TRUE);

-- Insert sample coupons
INSERT INTO coupons (code, discount_percentage, max_discount_amount, min_order_value, expiry_date) VALUES
('WELCOME50', 50, 200, 100, '2025-12-31 23:59:59'),
('ZOMATOIT', 30, 150, 200, '2025-12-31 23:59:59'),
('FOODIE20', 20, 100, 150, '2025-12-31 23:59:59');

-- Create indexes for better performance
CREATE INDEX idx_restaurant_id ON menu_items(restaurant_id);
CREATE INDEX idx_user_id ON addresses(user_id);
CREATE INDEX idx_order_user ON orders(user_id);
CREATE INDEX idx_order_status ON orders(order_status);
CREATE INDEX idx_coupon_code ON coupons(code);