import express from 'express';
import { 
    getEmployees, 
    getEmployee, 
    createEmployee, 
    updateEmployee, 
    deleteEmployee, 
    getEmployeesByLocation 
} from '../controllers/employeeController.js';

const router = express.Router();

router.get('/', getEmployees);
router.get('/department/:location', getEmployeesByLocation);
router.get('/:id', getEmployee);
router.post('/', createEmployee);
router.put('/:id', updateEmployee);
router.delete('/:id', deleteEmployee);

export default router;