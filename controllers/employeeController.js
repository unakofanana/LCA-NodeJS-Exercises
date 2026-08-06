import * as employeeModel from '../models/employeeModel.js';

export const getEmployees = async (req, res) => {
    try {
        const employees = await employeeModel.getAllEmployees();
        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching employees', error: error.message });
    }
};

export const getEmployee = async (req, res) => {
    try {
        const employee = await employeeModel.getEmployeeById(req.params.id);
        if (!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        res.status(200).json(employee);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching employee', error: error.message });
    }
};

export const createEmployee = async (req, res) => {
    try {
        const { name, email, department, department_id } = req.body;
        const result = await employeeModel.createEmployee(name, email, department, department_id);
        res.status(201).json({ message: 'Employee created successfully', id: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Error creating employee', error: error.message });
    }
};

export const updateEmployee = async (req, res) => {
    try {
        const { name, email, department, department_id } = req.body;
        const result = await employeeModel.updateEmployee(req.params.id, name, email, department, department_id);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        res.status(200).json({ message: 'Employee updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating employee', error: error.message });
    }
};

export const deleteEmployee = async (req, res) => {
    try {
        const result = await employeeModel.deleteEmployee(req.params.id);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        res.status(200).json({ message: 'Employee deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting employee', error: error.message });
    }
};

export const getEmployeesByLocation = async (req, res) => {
    try {
        const { location } = req.params;
        const employees = await employeeModel.getEmployeesByLocation(location);
        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching employees by location', error: error.message });
    }
};