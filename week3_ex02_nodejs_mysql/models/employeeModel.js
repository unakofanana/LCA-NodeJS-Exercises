import pool from '../config/db.js';

// 1. Get all employees
export const getAllEmployees = async () => {
    try {
        const [rows] = await pool.execute('SELECT * FROM employees');
        return rows;
    } catch (error) {
        console.error('Error in getAllEmployees:', error);
        throw error;
    }
};

// 2. Get employee by ID
export const getEmployeeById = async (id) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM employees WHERE id = ?', [id]);
        return rows[0];
    } catch (error) {
        console.error('Error in getEmployeeById:', error);
        throw error;
    }
};

// 3. Add an employee
export const addEmployee = async (name, email, department) => {
    try {
        const [result] = await pool.execute(
            'INSERT INTO employees (name, email, department) VALUES (?, ?, ?)',
            [name, email, department]
        );
        return result;
    } catch (error) {
        console.error('Error in addEmployee:', error);
        throw error;
    }
};

// 4. Delete an employee
export const deleteEmployee = async (id) => {
    try {
        const [result] = await pool.execute('DELETE FROM employees WHERE id = ?', [id]);
        return result;
    } catch (error) {
        console.error('Error in deleteEmployee:', error);
        throw error;
    }
};