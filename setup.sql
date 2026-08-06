USE techvibe_db;

-- 1. Create Departments Table
CREATE TABLE IF NOT EXISTS departments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    department_name VARCHAR(100) NOT NULL,
    location VARCHAR(100) NOT NULL
);

-- 2. Add department_id to Employees Table if it doesn't exist
ALTER TABLE employees 
ADD COLUMN department_id INT,
ADD CONSTRAINT fk_employee_department 
FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL;

-- 3. Seed Departments
INSERT INTO departments (department_name, location) VALUES 
('Engineering', 'Cape Town'),
('Marketing', 'Johannesburg'),
('Human Resources', 'Cape Town');

-- 4. Assign Departments to existing employees
UPDATE employees SET department_id = 1 WHERE id = 1;
UPDATE employees SET department_id = 2 WHERE id = 2;