import { 
    getAllProducts, 
    getProductById, 
    addProduct, 
    updateProduct, 
    deleteProduct 
} from './models/productModel.js';

import { 
    getAllEmployees, 
    getEmployeeById, 
    addEmployee, 
    deleteEmployee 
} from './models/employeeModel.js';

const runTests = async () => {
    try {
        console.log('====================================');
        console.log('--- TESTING PRODUCT MODEL ---');
        console.log('====================================');

        // 1. Get All Products
        console.log('\n1. All Products:');
        const initialProducts = await getAllProducts();
        console.log(initialProducts);

        // 2. Add a Product
        console.log('\n2. Adding a Product:');
        const addProductResult = await addProduct('Mrs H.S. Ball Chutney 470g', 38.99, 'Condiments');
        console.log('Inserted Product ID:', addProductResult.insertId);

        // 3. Get Product By ID
        console.log('\n3. Fetching Product ID 1:');
        const productOne = await getProductById(1);
        console.log(productOne);

        // 4. Update Product
        console.log('\n4. Updating Product ID 1:');
        await updateProduct(1, 'Biltong 250g (Large)', 99.99, 'Snacks');
        const updatedProduct = await getProductById(1);
        console.log('Updated Record:', updatedProduct);

        // 5. Delete Product
        console.log('\n5. Deleting Product ID 2:');
        await deleteProduct(2);
        console.log('Product deleted successfully.');


        console.log('\n====================================');
        console.log('--- TESTING EMPLOYEE MODEL ---');
        console.log('====================================');

        // 1. Get All Employees
        console.log('\n1. All Employees:');
        const initialEmployees = await getAllEmployees();
        console.log(initialEmployees);

        // 2. Add an Employee
        console.log('\n2. Adding an Employee:');
        const addEmpResult = await addEmployee('Kagiso Rabada', 'kagiso@techvibe.co.za', 'Marketing');
        console.log('Inserted Employee ID:', addEmpResult.insertId);

        // 3. Get Employee By ID
        console.log('\n3. Fetching Employee ID 1:');
        const empOne = await getEmployeeById(1);
        console.log(empOne);

        // 4. Delete Employee
        console.log('\n4. Deleting Employee ID 2:');
        await deleteEmployee(2);
        console.log('Employee deleted successfully.');

        console.log('\n====================================');
        console.log('All tests completed successfully!');
        console.log('====================================');

        process.exit(0);
    } catch (error) {
        console.error('Error executing tests in index.js:', error);
        process.exit(1);
    }
};

runTests();