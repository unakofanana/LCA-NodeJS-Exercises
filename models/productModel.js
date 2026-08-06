import pool from '../config/db.js';

export const getAllProducts = async () => {
    const [rows] = await pool.execute('SELECT * FROM products');
    return rows;
};

export const getProductById = async (id) => {
    const [rows] = await pool.execute('SELECT * FROM products WHERE id = ?', [id]);
    return rows[0];
};

export const createProduct = async (name, price, category) => {
    const [result] = await pool.execute(
        'INSERT INTO products (name, price, category) VALUES (?, ?, ?)',
        [name, price, category]
    );
    return result;
};

export const updateProduct = async (id, name, price, category) => {
    const [result] = await pool.execute(
        'UPDATE products SET name = ?, price = ?, category = ? WHERE id = ?',
        [name, price, category, id]
    );
    return result;
};

export const deleteProduct = async (id) => {
    const [result] = await pool.execute('DELETE FROM products WHERE id = ?', [id]);
    return result;
};