const express = require('express');
const app = express();
const employeeRoutes = require('./routes/employee.route');
const salaryRoutes = require('./routes/salary.route');
const matricsRoutes = require('./routes/metric.route');

// Middleware to parse JSON bodies
app.use(express.json());

app.use('/employees', employeeRoutes);
app.use('/salary', salaryRoutes);
app.use('/metrics', matricsRoutes);

module.exports = app;