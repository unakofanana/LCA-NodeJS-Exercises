import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const setupAndSeed = async () => {
    try {
        // Connect to MySQL server (without specifying DB_NAME yet)
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD,
            port: process.env.DB_PORT || 3307
        });

        console.log('Connected to MySQL server...');

        // 1. Create Database
        await connection.query(`CREATE DATABASE IF NOT EXISTS techvibe_db;`);
        await connection.query(`USE techvibe_db;`);
        console.log('Database techvibe_db ready.');

        // 2. Create Tables
        await connection.query(`
            CREATE TABLE IF NOT EXISTS products (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                price DECIMAL(10, 2) NOT NULL,
                category VARCHAR(255) NOT NULL
            );
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS employees (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                department VARCHAR(255) NOT NULL
            );
        `);
        console.log('Tables created successfully.');

        // 3. Clear existing data to avoid duplicate entries when re-running
        await connection.query(`DELETE FROM products;`);
        await connection.query(`DELETE FROM employees;`);

        // 4. Insert Seed Data
        await connection.query(`
            INSERT INTO products (name, price, category) VALUES
            ('Biltong 200g', 85.00, 'Snacks'),
            ('Boerewors 1kg', 120.00, 'Meat'),
            ('Rooibos Tea 80s', 45.50, 'Beverages'),
            ('Chakalaka Mild', 22.00, 'Canned Goods'),
            ('Amarula Cream 750ml', 180.00, 'Beverages');
        `);

        await connection.query(`
            INSERT INTO employees (name, email, department) VALUES
            ('Siyabonga Dlamini', 'siyabonga@techvibe.co.za', 'Development'),
            ('Thabo Mokoena', 'thabo@techvibe.co.za', 'Support'),
            ('Anika van der Merwe', 'anika@techvibe.co.za', 'Design'),
            ('Lindiwe Ndlovu', 'lindiwe@techvibe.co.za', 'HR'),
            ('Pieter Pretorius', 'pieter@techvibe.co.za', 'Sales');
        `);

        console.log('Data seeded successfully!');
        await connection.end();
        process.exit(0);
    } catch (error) {
        console.error('Database setup error:', error);
        process.exit(1);
    }
};

setupAndSeed();