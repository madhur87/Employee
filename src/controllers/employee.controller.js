const db = require('../db/db');
const createEmployee = (req, res) => {
    const { fullName, jobTitle, country, salary } = req.body;
    const stmt = db.prepare(`
        INSERT INTO employees (fullName, jobTitle, country, salary)
        VALUES (?, ?, ?, ?)
    `);
    const result = stmt.run(fullName, jobTitle, country, salary);
    res.status(201).json({
        id: result.lastInsertRowid,
        ...req.body
    });
};

const getEmployeeById = (req, res) => {
    const stmt = db.prepare(`
        SELECT * FROM employees WHERE id = ?
    `).get(req.params.id);
    if (!stmt) {
        return res.status(404).json({ message: "Employee not found" });
    }
    res.status(200).json(stmt);
};

const getAllEmployees = (req, res) => {
    const stmt = db.prepare(`
        SELECT * FROM employees
    `).all();
    if (!stmt) {
        return res.status(404).json({ message: "No employees found" });
    };
    res.status(200).json(stmt);
};

const updateEmployee = (req, res) => {
    const { fullName, jobTitle, country, salary } = req.body;
    const stmt = db.prepare(`   
        UPDATE employees SET fullName = ?, jobTitle = ?, country = ?, salary = ? WHERE id = ?
    `).run(fullName, jobTitle, country, salary, req.params.id);
    if (stmt.changes === 0) {
        return res.status(404).json({ message: "Employee not found" });
    }
    res.status(200).json({
        id: req.params.id,
        ...req.body
    });
};

const deleteEmployee = (req, res) => {
    const stmt = db.prepare(`
        DELETE FROM employees WHERE id = ?
    `).run(req.params.id);
    if (stmt.changes === 0) {
        return res.status(404).json({ message: "Employee not found" });
    }
    res.status(204).send();
}  

module.exports = {
    createEmployee,
    getEmployeeById,
    getAllEmployees,
    updateEmployee,
    deleteEmployee
};    