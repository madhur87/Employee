const router = require('express').Router();
const Joi = require('joi');
const validate = require('../middleware/validator');
const { createEmployee, getEmployeeById, getAllEmployees, updateEmployee, deleteEmployee } = require('../controllers/employee.controller');

// Validation schema for employee data
const employeeSchema = Joi.object({
    fullName: Joi.string().required(),
    jobTitle: Joi.string().required(),
    country: Joi.string().required(),
    salary: Joi.number().required()
});

router.post('/', validate(employeeSchema), createEmployee);
router.get('/:id', getEmployeeById);
router.get('/', getAllEmployees);
router.put('/:id', validate(employeeSchema), updateEmployee);
router.delete('/:id', deleteEmployee);

module.exports = router;