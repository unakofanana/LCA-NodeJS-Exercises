import pool from '../config/db.js';

// 1. Get all products
export const getAllProducts = async () => {
    try {
        const [rows] = await pool.execute('SELECT * FROM products');
        return rows;
    } catch (error) {
        console.error('Error in getAllProducts:', error);
        throw error;
    }
};

// 2. Get product by ID
export const getProductById = async (id) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM products WHERE id = ?', [id]);
        return rows[0];
    } catch (error) {
        console.error('Error in getProductById:', error);
        throw error;
    }
};

// 3. Add a product
export const addProduct = async (name, price, category) => {
    try {
        const [result] = await pool.execute(
            'INSERT INTO products (name, price, category) VALUES (?, ?, ?)',
            [name, price, category]
        );
        return result;
    } catch (error) {
        console.error('Error in addProduct:', error);
        throw error;
    }
};

// 4. Update a product
export const updateProduct = async (id, name, price, category) => {
    try {
        const [result] = await pool.execute(
            'UPDATE products SET name = ?, price = ?, category = ? WHERE id = ?',
            [name, price, category, id]
        );
        return result;
    } catch (error) {
        console.error('Error in updateProduct:', error);
        throw error;
    }
};

// 5. Delete a product
export const deleteProduct = async (id) => {
    try {
        const [result] = await pool.execute('DELETE FROM products WHERE id = ?', [id]);
        return result;
    } catch (error) {
        console.error('Error in deleteProduct:', error);
        throw error;
    }
};