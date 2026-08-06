import pool from '../config/db.js';

export const getAllEmployees = async () => {
    const [rows] = await pool.execute('SELECT * FROM employees');
    return rows;
};

export const getEmployeeById = async (id) => {
    const [rows] = await pool.execute('SELECT * FROM employees WHERE id = ?', [id]);
    return rows[0];
};

export const createEmployee = async (name, email, department, department_id) => {
    const [result] = await pool.execute(
        'INSERT INTO employees (name, email, department, department_id) VALUES (?, ?, ?, ?)',
        [name, email, department, department_id]
    );
    return result;
};

export const updateEmployee = async (id, name, email, department, department_id) => {
    const [result] = await pool.execute(
        'UPDATE employees SET name = ?, email = ?, department = ?, department_id = ? WHERE id = ?',
        [name, email, department, department_id, id]
    );
    return result;
};

export const deleteEmployee = async (id) => {
    const [result] = await pool.execute('DELETE FROM employees WHERE id = ?', [id]);
    return result;
};

export const getEmployeesByLocation = async (location) => {
    const query = `
        SELECT e.id, e.name, e.email, e.department, d.department_name, d.location
        FROM employees e
        INNER JOIN departments d ON e.department_id = d.id
        WHERE d.location = ?
    `;
    const [rows] = await pool.execute(query, [location]);
    return rows;
};